import { COLORS, TREE_CONFIG } from "../utils/constants.js";

export class Visualizer {
	constructor(treeSelector, arraySelector) {
		this.treeContainer = document.querySelector(treeSelector);
		this.arrayContainer = document.querySelector(arraySelector);
		this.svgNS = "http://www.w3.org/2000/svg";
	}

	getNodeColor(index, comparing, swapping, sorted) {
		if (sorted && sorted.includes(index)) return COLORS.SORTED;
		if (swapping && swapping.includes(index)) return COLORS.SWAPPING;
		if (comparing && comparing.includes(index)) return COLORS.COMPARING;
		return COLORS.DEFAULT;
	}

	render(frame) {
		if (!frame) return;
		this.renderTree(frame);
		this.renderArray(frame);
	}

	renderTree(frame) {
		const { array, comparing, swapping, sorted } = frame;
		if (!array || array.length === 0) return;

		const svg = document.createElementNS(this.svgNS, "svg");
		svg.setAttribute("width", "100%");
		svg.setAttribute("height", "100%");
		svg.setAttribute(
			"viewBox",
			"0 0 " + TREE_CONFIG.SVG_WIDTH + " " + TREE_CONFIG.SVG_HEIGHT,
		);

		const maxLevel = Math.floor(Math.log2(array.length));
		const nodeRadius = TREE_CONFIG.NODE_RADIUS;
		const levelHeight = TREE_CONFIG.LEVEL_HEIGHT;

		// Draw edges first (behind nodes)
		this.drawEdges(
			svg,
			array,
			0,
			TREE_CONFIG.SVG_WIDTH / 2,
			40,
			TREE_CONFIG.SVG_WIDTH / 4,
			0,
			maxLevel,
			levelHeight,
		);

		// Draw nodes
		this.drawNodes(
			svg,
			array,
			comparing,
			swapping,
			sorted,
			0,
			TREE_CONFIG.SVG_WIDTH / 2,
			40,
			TREE_CONFIG.SVG_WIDTH / 4,
			0,
			maxLevel,
			nodeRadius,
			levelHeight,
		);

		this.treeContainer.innerHTML = "";
		this.treeContainer.appendChild(svg);
	}

	drawEdges(svg, array, index, x, y, offsetX, level, maxLevel, levelHeight) {
		if (index >= array.length) return;

		const leftIdx = 2 * index + 1;
		const rightIdx = 2 * index + 2;
		const childY = y + levelHeight;
		const childOffset = offsetX / 2;

		if (leftIdx < array.length) {
			const leftX = x - offsetX;
			const line = document.createElementNS(this.svgNS, "line");
			line.setAttribute("x1", x);
			line.setAttribute("y1", y);
			line.setAttribute("x2", leftX);
			line.setAttribute("y2", childY);
			line.setAttribute("stroke", COLORS.BORDER);
			line.setAttribute("stroke-width", "2");
			svg.appendChild(line);
			this.drawEdges(
				svg,
				array,
				leftIdx,
				leftX,
				childY,
				childOffset,
				level + 1,
				maxLevel,
				levelHeight,
			);
		}

		if (rightIdx < array.length) {
			const rightX = x + offsetX;
			const line = document.createElementNS(this.svgNS, "line");
			line.setAttribute("x1", x);
			line.setAttribute("y1", y);
			line.setAttribute("x2", rightX);
			line.setAttribute("y2", childY);
			line.setAttribute("stroke", COLORS.BORDER);
			line.setAttribute("stroke-width", "2");
			svg.appendChild(line);
			this.drawEdges(
				svg,
				array,
				rightIdx,
				rightX,
				childY,
				childOffset,
				level + 1,
				maxLevel,
				levelHeight,
			);
		}
	}

	drawNodes(
		svg,
		array,
		comparing,
		swapping,
		sorted,
		index,
		x,
		y,
		offsetX,
		level,
		maxLevel,
		nodeRadius,
		levelHeight,
	) {
		if (index >= array.length) return;

		const color = this.getNodeColor(index, comparing, swapping, sorted);

		// Circle
		const circle = document.createElementNS(this.svgNS, "circle");
		circle.setAttribute("cx", x);
		circle.setAttribute("cy", y);
		circle.setAttribute("r", nodeRadius);
		circle.setAttribute("fill", color);
		circle.setAttribute(
			"stroke",
			color === COLORS.DEFAULT ? COLORS.BORDER : color,
		);
		circle.setAttribute("stroke-width", "2");
		circle.classList.add("tree-node");
		svg.appendChild(circle);

		// Text (value)
		const text = document.createElementNS(this.svgNS, "text");
		text.setAttribute("x", x);
		text.setAttribute("y", y + 5);
		text.setAttribute("text-anchor", "middle");
		text.setAttribute("font-size", "14");
		text.setAttribute("font-weight", "600");
		text.setAttribute(
			"fill",
			color === COLORS.DEFAULT ? COLORS.TEXT_PRIMARY : "#FFFFFF",
		);
		text.textContent = array[index];
		svg.appendChild(text);

		// Index label
		const indexLabel = document.createElementNS(this.svgNS, "text");
		indexLabel.setAttribute("x", x);
		indexLabel.setAttribute("y", y - nodeRadius - 5);
		indexLabel.setAttribute("text-anchor", "middle");
		indexLabel.setAttribute("font-size", "10");
		indexLabel.setAttribute("fill", COLORS.TEXT_SECONDARY);
		indexLabel.textContent = "[" + index + "]";
		svg.appendChild(indexLabel);

		const leftIdx = 2 * index + 1;
		const rightIdx = 2 * index + 2;
		const childY = y + levelHeight;
		const childOffset = offsetX / 2;

		if (leftIdx < array.length) {
			this.drawNodes(
				svg,
				array,
				comparing,
				swapping,
				sorted,
				leftIdx,
				x - offsetX,
				childY,
				childOffset,
				level + 1,
				maxLevel,
				nodeRadius,
				levelHeight,
			);
		}
		if (rightIdx < array.length) {
			this.drawNodes(
				svg,
				array,
				comparing,
				swapping,
				sorted,
				rightIdx,
				x + offsetX,
				childY,
				childOffset,
				level + 1,
				maxLevel,
				nodeRadius,
				levelHeight,
			);
		}
	}

	renderArray(frame) {
		const { array, comparing, swapping, sorted } = frame;
		if (!array || array.length === 0) return;

		this.arrayContainer.innerHTML = "";
		const maxVal = Math.max(...array);

		array.forEach((value, index) => {
			const wrapper = document.createElement("div");
			wrapper.className = "array-bar-wrapper";
			const bar = document.createElement("div");
			bar.className = "array-bar";
			const heightPercent = (value / maxVal) * 100;
			bar.style.height = heightPercent + "%";
			bar.style.backgroundColor = this.getNodeColor(index, comparing, swapping, sorted);
			const label = document.createElement("span");
			label.className = "array-bar-label";
			label.textContent = value;
			bar.appendChild(label);
			wrapper.appendChild(bar);
			const indexLabel = document.createElement("span");
			indexLabel.className = "array-bar-index";
			indexLabel.textContent = "[" + index + "]";
			wrapper.appendChild(indexLabel);
			this.arrayContainer.appendChild(wrapper);
		});
	}
}
