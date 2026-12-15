var ww = ww || {}



ww.drawGauge = {}
ww.drawGauge.getGauge = [
    {
        type: "stroke",  //"stroke" 绘制边框 , "fill" 填充
        //color: "#fff",   //颜色 ,也可以使用 [0,"#fff",0.5,"#f0f",1,"#000"]
        color:[1,"#fff",1,"#f0f",1,"#000"],
        line: {
            lineCap: "round",	//设置或返回线条的结束端点样式
            lineJoin: "round",	//设置或返回两条线相交时，所创建的拐角类型
            lineWidth: 1,	//设置或返回当前的线条宽度(绘制边框的宽度)
            //miterLimit:0  ,//设置或返回最大斜接长度
        },
        height: 12,  //血条绘制高度  不设置或为0为行高
        rate: false,   //是否根据当前比例改变宽  false 不是
        radius: 4,  //边角处圆弧的大小
        xp: 0,  //绘制时x的偏移值
        yp: 0,  //绘制时y的偏移值
        wp: 0,  //绘制时宽的偏移值  
        hp: 0,  //绘制时高的偏移值 
        j0: 0, j1: 0, j2: 0, j3: 0,  //四个角是否用圆弧 1 不用, 0 使用
        vertical: false,   
    }

]
ww.drawGauge.getFill = {
    type: "fill",   //"stroke" 绘制边框 , "fill" 填充
    line: {
        lineCap: "round",	//设置或返回线条的结束端点样式
        lineJoin: "round",	//设置或返回两条线相交时，所创建的拐角类型
        lineWidth: 1,	//设置或返回当前的线条宽度
        //miterLimit:0  ,//设置或返回最大斜接长度
    },
    height: 12,    //血条绘制高度  不设置或为0为行高
    rate: true,    //是否根据当前比例改变宽  ture 是
    radius: 2,     //边角处圆弧的大小
    xp: 3,  //绘制时x的偏移值
    yp: 3,  //绘制时y的偏移值
    wp: -6,  //绘制时宽的偏移值  
    hp: -6, //绘制时高的偏移值 
    j0: 0, j1: 0, j2: 0, j3: 0,  //四个角是否用圆弧 1 不用, 0 使用
    vertical: false,
}

Window_Base.prototype.drawGaugeDo = function (x, y, width, rate, set) {

    var basey = y + this.lineHeight()
    var type = set.type
    var height = set.height || this.lineHeight()
    var line = set.line
    var radius = set.radius || 0

    var xp = set.xp || 0
    var yp = set.yp || 0
    var wp = set.wp || 0
    var hp = set.hp || 0
    var gaugeX = x + xp
    var gaugeY = basey - height + yp
    var gaugeW = Math.floor((width + wp) * (set.rate ? rate : 1));
    var gaugeH = height + hp

    var color = set.color


    if (Array.isArray( color)) {
        var color = color.slice(0)
        if (set.vertical) {
            color.unshift("createLinearGradient", gaugeX, gaugeY, gaugeX, gaugeY + gaugeH);
        } else {
            color.unshift("createLinearGradient", gaugeX, gaugeY, gaugeX + gaugeW, gaugeY);
        }
    }
    this.contents.drawRoundedRectangle(gaugeX, gaugeY, gaugeW, gaugeH, radius, color, line, type)

}

Window_Base.prototype.drawGauge = function (x, y, width, rate, color1, color2) {

    for (var i = 0; i < ww.drawGauge.getGauge.length; i++) {
        var set = ww.drawGauge.getGauge[i]
        this.drawGaugeDo(x, y, width, rate, set)
    }

    
    var set = ww.drawGauge.getFill
    set.color = [0, color1, 1, color2]
    this.drawGaugeDo(x, y, width, rate, set)
};





Bitmap.prototype.drawRoundedRectangle = function (x, y, width, height, radius, color, line, type, j0, j1, j2, j3) {
    var type = (type == "stroke" || type == "fill") ? type : type ? "fill" : "stroke"
    //环境 = 环境
    var context = this._context;
    //环境 保存()
    context.save();

    if (Array.isArray(color)) {
        var p = color
        if (p[0] == "createLinearGradient") {
            var canvasGradient = context.createLinearGradient(p[1], p[2], p[3], p[4]);
            for (var pi = 5; pi < p.length; pi += 2) {
                canvasGradient.addColorStop(p[pi], p[pi + 1]);
            }
        } else if (p[0] == "createRadialGradient") {
            var canvasGradient = context.createLinearGradient(p[1], p[2], p[3], p[4], p[5]);
            for (var pi = 6; pi < p.length; pi += 2) {
                canvasGradient.addColorStop(p[pi], p[pi + 1]);
            }
        } else {
            var canvasGradient = p[0]
        }
        context[type + 'Style'] = canvasGradient;
    } else {
        context[type + 'Style'] = color;
    }

    if (line) {
        for (var i in line) {
            context[i] = line[i]
        }
    }
    /**
     * 0 3
     * 1 2
     */
    context.beginPath();
    //左上点
    context.moveTo(x, y + radius);
    //往下
    context.lineTo(x, y + height - radius);
    //角1处理
    if (j1) {
        context.lineTo(x, y + height);
        context.lineTo(x + radius, y + height);
    } else {
        context.quadraticCurveTo(x, y + height, x + radius, y + height);
    }
    //往左
    context.lineTo(x + width - radius, y + height);
    //角2处理 
    if (j2) {
        context.lineTo(x + width, y + height);
        context.lineTo(x + width, y + height - radius);
    } else {
        context.quadraticCurveTo(x + width, y + height, x + width, y + height - radius);
    }
    //往上
    context.lineTo(x + width, y + radius);
    //角3处理  
    if (j3) {
        context.lineTo(x + width, y);
        context.lineTo(x + width - radius, y);
    } else {
        context.quadraticCurveTo(x + width, y, x + width - radius, y);
    }
    //往左
    context.lineTo(x + radius, y);
    //角0处理 
    if (j0) {
        context.lineTo(x, y);
        context.lineTo(x, y + radius);
    } else {
        context.quadraticCurveTo(x, y, x, y + radius);
    }

    context.closePath();
    context[type]();
    //环境 恢复()
    context.restore();
    //设置发生更改()
    this._setDirty();

}
