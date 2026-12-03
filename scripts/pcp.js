/**
 * When adding more axis:
 *  - add name to the dimensions
 *  - and adjust the .domain() inside foreach loop
 */

// Parallel Coordinate Plot Code
var svg = d3.select('svg')

var margin = { top: 40, right: 50, bottom: 40, left: 50 },
    width = 800 - margin.left - margin.right,
    height = 800 - margin.top - margin.bottom;

// Create the SVG canvas
var pcpChart = d3.select("#pcp-chart")
    .append("svg")
    .attr("id", "pcp-svg")
    .attr("width", width + margin.left + margin.right)
    .attr("height", height +  margin.top + margin.bottom)
    .append("g")
    .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

// This defines how many axis will be in the PCP
var dimensions = ["Axis 1", "Axis 2"];

// This will space out the different 'y axis'(s) across the x-axis
var spaceAxis = d3
    .scalePoint()
    .range([0, width])
    .padding(0.5)
    .domain(dimensions)

// This will track the scale all of the different Y-axis for the PCP
var y = {}
dimensions.forEach(function(dim) {
    y[dim] = d3.scaleLinear()
        .domain([0, 100])
        .range([height, 0]);
})

// Adjust the axis
pcpChart.selectAll(".axis")
    .data(dimensions)
    .enter()
    .append("g")
    .attr("class", "axis")
    .attr("transform", function(d) {
        return "translate(" + spaceAxis(d) + ", 0)";
    })
    .each(function(d) {
        d3.select(this)
            .call(d3.axisLeft(y[d]));
    })
    .append("text")
    .style("text-anchor", "middle")
    .attr("y", -12)
    .text(function(d) {
        return d;
    })
    .style("fill", "black")