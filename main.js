// var parseYear = d3.timeParse("%Y");
// load the data and draw the diagrams
d3.csv("data/more_test_data.csv", function(csv) {
    // loop though all of the columns
    for (var i = 0; i < csv.length; ++i) {
        csv[i]["Domain"] = String(csv[i]["Domain"])
        csv[i]["Area"] = String(csv[i]["Area"])
        csv[i]["Element"] = String(csv[i]["Element"])
        csv[i]["Item"] = String(csv[i]["Item"])
        csv[i]["Year"] = Number(csv[i]["Year"])
        csv[i]["Value"] = Number(csv[i]["Value"])
    }

    drawPCP(csv)

})