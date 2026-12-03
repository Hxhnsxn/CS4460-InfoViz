/**
 * When adding more axis:
 *  - add name to the dimensions
 *  - and adjust the .domain() inside foreach loop if needed
 */
function drawPCP(data) {
    // Parallel Coordinate Plot Code
    var svg = d3.select('svg')

    var margin = { top: 40, right: 50, bottom: 40, left: 50 },
        width = 1200 - margin.left - margin.right,
        height = 650 - margin.top - margin.bottom;

    // Create the SVG canvas
    var pcpChart = d3.select("#pcp-chart")
        .append("svg")
        .attr("id", "pcp-svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height +  margin.top + margin.bottom)
        .append("g")
        .attr("transform", "translate(" + margin.left + "," + margin.top + ")");

    // This defines how many axis will be in the PCP
    // var dimensions = ["Axis 1", "Axis 2", "Axis 3"];  // used as a placeholder
    var dimensions = ["Item", "Year", "Value"]; // "Domain", "Area", "Element", 
    // This will space out the different axis(s) across the x-axis
    var spaceAxis = d3
        .scalePoint()
        .range([0, width])
        .padding(0.5)
        .domain(dimensions)

    // This will track the scale all of the different Y-axis for the PCP
    var y = {}
    dimensions.forEach(function(dim) {
        // "Domain", "Area", "Element", 
        if(dim == "Value") {
            y[dim] = d3.scaleLog()
                .domain(d3.extent(data, function(d) { 
                    return d[dim]
                }))
                .range([height, 0]);
        } else if (dim == "Year") {
            y[dim] = y[dim] = d3.scaleTime() // TIME
                .domain(d3.extent(data, function(d) {
                    return d[dim]
                }))
                .range([height, 0]);
        } else {
            // Used for Nominal data
            var nameVal = Array.from(new Set(data.map(function(d) {
                return d[dim]
            })))
            y[dim] = d3.scalePoint()
                .domain(nameVal)
                .range([height, 0]);
        }
    })

    // helper that will build a path for a single piece of data
    function buildLine(d) {
        return d3.line()(dimensions.map(function(p) {
            return [spaceAxis(p), y[p](d[p])]
        }))
    }
    /**
     * This is the drawing logic
     *  - 1st draw the lines from the row of data
     *  - 2nd draw the axis
     */
    var color = d3.scaleOrdinal(d3.schemeCategory10)

    // draw the lines
    pcpChart.selectAll(".pcp-line")
        .data(data)
        .enter()
        .append("path")
        .attr("class", "pcp-line")
        .attr("d", buildLine)
        .style("fill", "none")
        .style("stroke", function(d) { return color(d.Item)})
        .style("stroke-width", 2.5)
        .style("opacity", 0.5)

    
    // draw axis on top
    pcpChart.selectAll(".axis")
        .data(dimensions)
        .enter()
        .append("g")
        .attr("class", "axis")
        .attr("transform", function(d) {
            return "translate(" + spaceAxis(d) + ", 0)";
        })
        .each(function(d) {
            var axis = d3.axisLeft(y[d])
            if (d == "Value") {
                axis.ticks(8).tickFormat(d3.format(".0s"))
            } else if (d == "Year") {
                axis.tickFormat(d3.format("d"))
            }
            d3.select(this).call(axis);
        })
        .append("text")
        .style("text-anchor", "middle")
        .attr("y", -12)
        .text(function(d) {
            return d;
        })
        .style("fill", "black")
}
