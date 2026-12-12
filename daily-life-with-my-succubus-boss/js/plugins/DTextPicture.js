//=============================================================================
//  MV插件：數字小鍵盤
//  v 1.00
//=============================================================================
/*:
* @plugindesc 數字小鍵盤
* @author wandererc(子商)
*
* @param code number
* @desc 數值輸入後存入的變數編號，預設使用3號變數
* @default 3
*
* @param code cap
* @desc 本次數值輸入的最大值，超過無法輸入，預設使用4號變數
* @default 4
*
* @param code max digits
* @desc 本次數值輸入總共幾位數，預設使用5號變數(變數範圍：1~8)
* @default 5
*
* @param code BackGround
* @desc 背景圖片檔名，大小需為(360*395)，並放在img\picture下
* @default codeinputBG
*
* @param code TEXT
* @desc 輸入密碼前的提示文字
* @default 請輸入數字！
*
* @param code opacity
* @desc 數字小鍵盤的視窗的透明度
* @default 0
*
* @param code window x
* @desc 數字小鍵盤視窗的X座標(左上角為(0,0)
* @default 280
*
* @param code window y
* @desc 數字小鍵盤視窗的Y座標(左上角為(0,0)
* @default 40
*
* @param close mouse light
* @desc 關閉選項上的滑鼠光標，不影響滑鼠輸入
* @type boolean
* @on YES
* @off NO
* NO - false     YES - true
* @default false
*
* ============================================================================
* @help
*
* ============================================================================
* 《使用說明》
* ============================================================================
* 本插件為純滑鼠輸入，如果需要鍵盤輸入，請額外掛載以下兩個插件：
* (1) FullKeyboard  
* 載點： https://home.gamer.com.tw/creationDetail.php?sn=3014153
*
* (2) wand_CodeInput_KeyboardPLUS
* 本插件專屬的鍵盤輸入PLUS
*
* 總共需要三個插件
* 詳細說明：https://home.gamer.com.tw/creationDetail.php?sn=3950284
* ============================================================================
* (一)設定變數
* 
*　　需使用三個遊戲內變數，此變數號碼可由插件設定修改：
*
*　　code number ：數值輸入後存入的變數編號，預設使用3號變數
*　　(預設：0)
*
*　　code cap ：本次數值輸入的最大值，超過會自動變成最大值，預設使用4號變數
*　　(預設：99999999)
*
*　　code max digits ：本次數值輸入總共幾位數，預設使用5號變數
*　　(變數範圍：1~8) (預設：8)
*
* 　***變數內容可在遊戲內的事件用控制變數自行修改***
*	***建議啟用插件後立刻修改變數編號***
*
*　　code BackGround ：背景圖片檔名，大小需為(360*395)，並放在img\picture下
*
*　　code TEXT ：跟數字小鍵盤一起出現的提示文字，一定要有
*
*　　code opacity ：數字小鍵盤的視窗的透明度
*
*　　code window x ：數字小鍵盤視窗的X座標(左上角為(0,0)
*
*　　code window y ：數字小鍵盤視窗的Y座標(左上角為(0,0)
*
*　　close mouse light ：關閉選單上的滑鼠光標，如果你嫌他醜可以關掉
*
*
* (二)遊戲內開啟數字小鍵盤：
*
*　　在事件內使用插件命令 open_CodeInput
*
* (三)離開數字小鍵盤：
*
*　　在介面內按下 "滑鼠右鍵"or"鍵盤ESC"即可離開
*
* ============================================================================
*  本插件使用疑問或BUG可聯繫：
* ============================================================================
*
*   巴哈小屋：https://home.gamer.com.tw/homeindex.php?owner=wandererc
* 　QQ：1147168340 
* 　Line-ID：wandererc
*
* ============================================================================
*  END HELP
* ============================================================================
*/
//---------------------------------------------------------------

//設定本插件使用的變數

//---------------------------------------------------------------


var wand_codeInput = PluginManager.parameters( 'wand_CodeInput' );

var wand_codeNumber = Number(wand_codeInput['code number'] || '3' );
var wand_codeCap = Number(wand_codeInput['code cap'] || '4');
var wand_codeMax = Number(wand_codeInput['code max digits'] || '5');
var wand_codeTEXT = String( wand_codeInput['code TEXT'] || '請輸入密碼！' );
var wand_codeWinBG = String( wand_codeInput['code BackGround'] || 'codeinputBG' );
var wand_codeOpa = Number(wand_codeInput['code opacity'] || 0);
var wand_codeWinX = Number(wand_codeInput['code window x'] || 280);
var wand_codeWinY = Number(wand_codeInput['code window y'] || 40);
var wand_codeNoMouseLight = String(wand_codeInput['close mouse light']);
wand_codeNoMouseLight = eval(wand_codeNoMouseLight); 



//---------------------------------------------------------------

//插件命令

//---------------------------------------------------------------
var wand_pluginCommand = Game_Interpreter.prototype.pluginCommand;
Game_Interpreter.prototype.pluginCommand = function(command, args) {
    wand_pluginCommand.call(this, command, args);
    switch (command) {
	
    case 'open_CodeInput':
		
		var variableId = 3;					

		$gameScreen.showPicture( 99, wand_codeWinBG, 0, wand_codeWinX, wand_codeWinY, 100, 100, 255, 0);	
		$gameMessage.add(wand_codeTEXT);		
		$gameMessage.setCodeInput(variableId);

		break;	

    }
};


//---------------------------------------------------------------

//將密碼視窗加入Message視窗

//---------------------------------------------------------------

var wand_codeClear = Game_Message.prototype.clear;
Game_Message.prototype.clear = function() {
	wand_codeClear.call(this);
    this._codeInputVariableId = 0;

}; 

Game_Message.prototype.setCodeInput = function(variableId) {

	this._codeInputVariableId = variableId;
	
	if (this._codeInputVariableId > 0) {
	
		return true;
	}else {
		
		return false;
	};

}; 

Game_Message.prototype.isCodeInput = function() {
    return this._codeInputVariableId > 0;
};


var wand_codeInput = Window_Message.prototype.createSubWindows;
Window_Message.prototype.createSubWindows  = function() {
	wand_codeInput.call(this);
	
	this._codeWindow = new Window_CodeInputPad(this);
	
};


var wand_codestartInput = Window_Message.prototype.startInput;
Window_Message.prototype.startInput  = function() {
	
	wand_codestartInput.call(this);
	
    if ($gameMessage.isCodeInput()) {
		
        this._codeWindow.start();                     //<<-------------在這裡叫出來
        return true;
    };
};


Window_Message.prototype.subWindows = function() {
    return [this._goldWindow, this._choiceWindow,
			this._codeWindow,							//<<-------------加了這一行
            this._numberWindow, this._itemWindow];
};  


  
Window_Message.prototype.isAnySubWindowActive = function() {
    return (this._choiceWindow.active ||
            this._numberWindow.active ||
			this._codeWindow.active	  ||				//<<-------------加了這一行 
            this._itemWindow.active);
};


//-----------------------------------------------------------------------------
// Window_CodeInputPad
//《密碼輸入視窗》
//-----------------------------------------------------------------------------

function Window_CodeInputPad() {
    this.initialize.apply(this, arguments);
}

Window_CodeInputPad.prototype = Object.create(Window_Command.prototype);
Window_CodeInputPad.prototype.constructor = Window_CodeInputPad;

Window_CodeInputPad.prototype.initialize = function(messageWindow) {
	this._messageWindow = messageWindow;
    Window_Command.prototype.initialize.call(this, 0, 0);

    this.deactivate();
	this._nowCount =  1;
	this._showCount01 = 0;
	this._showCount02 = 0;
	this._showCount03 = 0;
	this._showCount04 = 0;
	this._showCount05 = 0;
	this._showCount06 = 0;
	this._showCount07 = 0;
	this._showCount08 = 0;	
    this.openness = 0;

};

Window_CodeInputPad.prototype.start = function() {

    this._maxDigits = $gameVariables.value(wand_codeMax)|| 8;
    this._number = $gameVariables.value(wand_codeNumber)|| 0;
	this._capNumber = $gameVariables.value(wand_codeCap)|| 99999999;
	
	//this.x = (Graphics.boxWidth - 400) / 2 ;	    
	this.x = wand_codeWinX ;
	this.y = wand_codeWinY;
    this.opacity = wand_codeOpa;	
	
    this.refresh();
	this.open();
    this.activate();
    this.select(9);

	
};



Window_CodeInputPad.prototype.windowWidth = function() {

    return 360;

};


Window_CodeInputPad.prototype.windowHeight = function() {

    return 400;

};


Window_CodeInputPad.prototype.maxCols = function() {
	
    return 3;
};


Window_CodeInputPad.prototype.makeCommandList = function() {
	
        this.addCommand('7', 'padNum07');
        this.addCommand('8', 'padNum08');
        this.addCommand('9', 'padNum09');
        this.addCommand('4', 'padNum04');	
        this.addCommand('5', 'padNum05');	
        this.addCommand('6', 'padNum06');	
        this.addCommand('1', 'padNum01');	
        this.addCommand('2', 'padNum02');	
        this.addCommand('3', 'padNum03');			
        this.addCommand('0', 'padNum00');
        this.addCommand('退回', 'padNumBack');		
        this.addCommand('確定', 'padNumOK');
				
};

Window_CodeInputPad.prototype.itemTextAlign = function() {
    return 'center';
};

Window_CodeInputPad.prototype.drawItem = function(index) {
	
    var rect = this.itemRectForText(index);
	this.drawNum();
    this.drawText(this.commandName(index), rect.x , rect.y , rect.width  ,'center' );
};



//顯示最上方輸入結果
Window_CodeInputPad.prototype.drawNum = function(index) {
		
	this.contents.fontSize = 36;
	
    switch (this._maxDigits) {
		
		case 1:

			this.drawText( this._showCount01 , 251, 20, 36 ,'center');

			break;

		case 4:

			this.drawText( this._showCount04 , 160, 20, 36 ,'center');		
			this.drawText( this._showCount03 , 191, 20, 36 ,'center');	
			this.drawText( this._showCount02 , 221, 20, 36 ,'center');
			this.drawText( this._showCount01 , 251, 20, 36 ,'center');

			break;	
			
		case 5:

			this.drawText( this._showCount05 , 130, 20, 36 ,'center');	
			this.drawText( this._showCount04 , 160, 20, 36 ,'center');		
			this.drawText( this._showCount03 , 191, 20, 36 ,'center');	
			this.drawText( this._showCount02 , 221, 20, 36 ,'center');
			this.drawText( this._showCount01 , 251, 20, 36 ,'center');

			break;				

		case 6:

			this.drawText( this._showCount06 , 99, 20, 36 ,'center');	
			this.drawText( this._showCount05 , 130, 20, 36 ,'center');	
			this.drawText( this._showCount04 , 160, 20, 36 ,'center');		
			this.drawText( this._showCount03 , 191, 20, 36 ,'center');	
			this.drawText( this._showCount02 , 221, 20, 36 ,'center');
			this.drawText( this._showCount01 , 251, 20, 36 ,'center');

			break;	
			
		case 7:

			this.drawText( this._showCount07 , 68, 20, 36 ,'center');		
			this.drawText( this._showCount06 , 99, 20, 36 ,'center');	
			this.drawText( this._showCount05 , 130, 20, 36 ,'center');	
			this.drawText( this._showCount04 , 160, 20, 36 ,'center');		
			this.drawText( this._showCount03 , 191, 20, 36 ,'center');	
			this.drawText( this._showCount02 , 221, 20, 36 ,'center');
			this.drawText( this._showCount01 , 251, 20, 36 ,'center');

			break;	
			
		case 8:

			this.drawText( this._showCount08 , 36, 20, 36 ,'center');	
			this.drawText( this._showCount07 , 68, 20, 36 ,'center');		
			this.drawText( this._showCount06 , 99, 20, 36 ,'center');	
			this.drawText( this._showCount05 , 130, 20, 36 ,'center');	
			this.drawText( this._showCount04 , 160, 20, 36 ,'center');		
			this.drawText( this._showCount03 , 191, 20, 36 ,'center');	
			this.drawText( this._showCount02 , 221, 20, 36 ,'center');
			this.drawText( this._showCount01 , 251, 20, 36 ,'center');

			break;		
			
			
	}		
	
	this._number = (this._showCount08 * 10000000) + (this._showCount07 * 1000000) + (this._showCount06 * 100000) + 
					(this._showCount05 * 10000)  +  (this._showCount04 * 1000)  +  (this._showCount03 * 100)  +
					(this._showCount02 * 10)  + this._showCount01;
	
	this.resetFontSettings();	

};



Window_CodeInputPad.prototype.itemRect = function(index) {
    var rect = new Rectangle();
    var maxCols = this.maxCols();
    rect.width = 80;
    rect.height = 52;
    rect.x = 25 + index % maxCols * (rect.width + 18) - this._scrollX;
    rect.y = Math.floor(index / maxCols) * ( rect.height + 12 ) - this._scrollY + 100;
	
    return rect;
};


Window_CodeInputPad.prototype.isCancelEnabled = function() {
    return $gameMessage.choiceCancelType() !== -1;
};


Window_CodeInputPad.prototype.nowCount = function() {

    switch (this._nowCount) {
		
		case 1:
				
			this._nowCount　+= 1;
		
			break;			
			
		
		case 2:
		
			this._showCount02 = this._showCount01;
			this._nowCount　+= 1;			
			
			break;
		
		case 3:
		
			this._showCount03 = this._showCount02;		
			this._showCount02 = this._showCount01;
			this._nowCount　+= 1;			
			
			break;
		
		case 4:
		
			this._showCount04 = this._showCount03;			
			this._showCount03 = this._showCount02;		
			this._showCount02 = this._showCount01;
			this._nowCount　+= 1;			
			
			break;

		case 5:
			this._showCount05 = this._showCount04;			
			this._showCount04 = this._showCount03;			
			this._showCount03 = this._showCount02;		
			this._showCount02 = this._showCount01;
			this._nowCount　+= 1;			
			
			break;

		case 6:
			this._showCount06 = this._showCount05;	
			this._showCount05 = this._showCount04;			
			this._showCount04 = this._showCount03;			
			this._showCount03 = this._showCount02;		
			this._showCount02 = this._showCount01;
			this._nowCount　+= 1;			
			
			break;

		case 7:
		
			this._showCount07 = this._showCount06;			
			this._showCount06 = this._showCount05;	
			this._showCount05 = this._showCount04;			
			this._showCount04 = this._showCount03;			
			this._showCount03 = this._showCount02;		
			this._showCount02 = this._showCount01;
			this._nowCount　+= 1;			
			
			break;		
			
		case 8:
 			this._showCount08 = this._showCount07;			
			this._showCount07 = this._showCount06;			
			this._showCount06 = this._showCount05;	
			this._showCount05 = this._showCount04;			
			this._showCount04 = this._showCount03;			
			this._showCount03 = this._showCount02;		
			this._showCount02 = this._showCount01;
			this._nowCount　+= 1;			 
			
			break;	
			
		case 9:

			
			break;			
			
    }	


	
};


Window_CodeInputPad.prototype.backCount = function() {

	    switch (this._nowCount) {
		
		case 1:
				
			this._showCount01 = 0;
			break;			
			
		
		case 2:
		
			this._showCount01 = this._showCount02;
			this._showCount02 = 0;
			this._nowCount　-= 1;			
			
			break;
		
		case 3:
		
			this._showCount01 = this._showCount02;
			this._showCount02 = this._showCount03;
			this._showCount03 = 0;
			this._nowCount　-= 1;			
			
			break;
		
		case 4:
		
			this._showCount01 = this._showCount02;
			this._showCount02 = this._showCount03;
			this._showCount03 = this._showCount04;	
			this._showCount04 = 0;	
			this._nowCount　-= 1;			
			
			break;

		case 5:
			this._showCount01 = this._showCount02;
			this._showCount02 = this._showCount03;
			this._showCount03 = this._showCount04;	
			this._showCount04 = this._showCount05;	
			this._showCount05 = 0;	
			this._nowCount　-= 1;			
			
			break;

		case 6:
			this._showCount01 = this._showCount02;
			this._showCount02 = this._showCount03;
			this._showCount03 = this._showCount04;	
			this._showCount04 = this._showCount05;	
			this._showCount05 = this._showCount06;	
			this._showCount06 = 0;
			this._nowCount　-= 1;			
			
			break;

		case 7:
		
			this._showCount01 = this._showCount02;
			this._showCount02 = this._showCount03;
			this._showCount03 = this._showCount04;	
			this._showCount04 = this._showCount05;	
			this._showCount05 = this._showCount06;	
			this._showCount06 = this._showCount07;
			this._showCount07 = 0;	
			this._nowCount　-= 1;			
			
			break;		
			
		case 8:
			this._showCount01 = this._showCount02;
			this._showCount02 = this._showCount03;
			this._showCount03 = this._showCount04;	
			this._showCount04 = this._showCount05;	
			this._showCount05 = this._showCount06;	
			this._showCount06 = this._showCount07;
			this._showCount07 = this._showCount08;			
			this._showCount08 = 0;		
			this._nowCount　-= 1;				
			
			break;	
			
		case 9:
		
			this._nowCount　-= 1;	
			break;				
			
    }	

	this._number = (this._showCount08 * 10000000) + (this._showCount07 * 1000000) + (this._showCount06 * 100000) + 
					(this._showCount05 * 10000)  +  (this._showCount04 * 1000)  +  (this._showCount03 * 100)  +
					(this._showCount02 * 10)  + this._showCount01;
	
	
};


Window_CodeInputPad.prototype.updateCursor = function() {
    if (this._cursorAll) {
        var allRowsHeight = this.maxRows() * this.itemHeight();
        this.setCursorRect(0, 0, this.contents.width, allRowsHeight);
        this.setTopRow(0);
    } else if (this.isCursorVisible()) {
        var rect = this.itemRect(this.index());
		
  		if (wand_codeNoMouseLight){
			
			//取消內定的滑鼠光標
			
		}else {
			
			//保留內定的滑鼠光標
			this.setCursorRect(rect.x, rect.y, rect.width, rect.height); 
			
		}  
		
    } else {
        this.setCursorRect(0, 0, 0, 0);
    }
};   


Window_CodeInputPad.prototype.showCount = function() {
	var symbol = this.currentSymbol();
		
    switch (symbol) {
		
		case 'padNum00':

			if ( this._nowCount > 1 ){
				

				this.nowCount();
				this._showCount01 = 0;
				
			}

			break;
		
		case 'padNum01':
		

			this.nowCount();
			this._showCount01 = 1;

	

			break;
		
		case 'padNum02':
		

			this.nowCount();
			this._showCount01 = 2;

			
			break;		
		
		case 'padNum03':
		

			this.nowCount();
			this._showCount01 = 3;

			
			break;		

		case 'padNum04':
		

			this.nowCount();
			this._showCount01 = 4;

			
			break;	
		
		case 'padNum05':
		

			this.nowCount();
			this._showCount01 = 5;

			
			break;	
		
		case 'padNum06':
		

			this.nowCount();
			this._showCount01 = 6;

			
			break;			

		case 'padNum07':
		

			this.nowCount();
			this._showCount01 = 7;


			break;	

		case 'padNum08':
		
	
			this.nowCount();
			this._showCount01 = 8;
	
			
			break;		

		case 'padNum09':
		
	
			this.nowCount();
			this._showCount01 = 9;

			
			break;			
    }	

	this.checkCap();
};


Window_CodeInputPad.prototype.codeClear = function() {


	this._nowCount = 1;
	this._showCount01 = 0;
	this._showCount02 = 0;
	this._showCount03 = 0;
	this._showCount04 = 0;
	this._showCount05 = 0;
	this._showCount06 = 0;
	this._showCount07 = 0;
	this._showCount08 = 0;	
	
};


Window_CodeInputPad.prototype.onCodeOk = function() {
	var symbol = this.currentSymbol();

	if ( symbol == 'padNumOK' ){

		this._number = (this._showCount08 * 10000000) + (this._showCount07 * 1000000) + (this._showCount06 * 100000) + 
					   (this._showCount05 * 10000)  +  (this._showCount04 * 1000)  +  (this._showCount03 * 100)  +
					   (this._showCount02 * 10)  + this._showCount01;
		
		if (  this._number <= this._capNumber) {
		
			SoundManager.playOk();
			$gameVariables.setValue(wand_codeNumber, this._number);
			$gameScreen.erasePicture(99);		
			this._number = 0;
			this.codeClear();		
			this._messageWindow.terminateMessage();
			this.updateInputData();
			this.deactivate();
			this.close();  
			$gameMessage.clear();			
			
		} else {
		
			SoundManager.playCancel();
	
		}	
	}

};


Window_CodeInputPad.prototype.onCodeBack = function() {
	var symbol = this.currentSymbol();

	if ( symbol == 'padNumBack'){
		
		SoundManager.playCancel();
		this.backCount();

	}

};

Window_CodeInputPad.prototype.checkCap = function() {

	this._number = (this._showCount08 * 10000000) + (this._showCount07 * 1000000) + (this._showCount06 * 100000) + 
					(this._showCount05 * 10000)  +  (this._showCount04 * 1000)  +  (this._showCount03 * 100)  +
					(this._showCount02 * 10)  + this._showCount01;


	this._capCount01 = this._capNumber % 10;
	this._capCount02 = Math.floor(this._capNumber / 10) % 10;
	this._capCount03 = Math.floor(this._capNumber / 100) % 10;
	this._capCount04 = Math.floor(this._capNumber / 1000) % 10;	
	this._capCount05 = Math.floor(this._capNumber / 10000) % 10;	
	this._capCount06 = Math.floor(this._capNumber / 100000) % 10;	
	this._capCount07 = Math.floor(this._capNumber / 1000000) % 10;
	this._capCount08 = Math.floor(this._capNumber / 10000000) % 10;
	

	if (this._number < this._capNumber){
		
		//this.showCount();
				
	}else {
		
		this._showCount01 = this._capCount01;
		this._showCount02 = this._capCount02;
		this._showCount03 = this._capCount03;
		this._showCount04 = this._capCount04;
		this._showCount05 = this._capCount05;
		this._showCount06 = this._capCount06;
		this._showCount07 = this._capCount07;
		this._showCount08 = this._capCount08;		
		
		
		this._number = this._capNumber;
		
	};

	this.drawNum();
	this.refresh();	

};

Window_CodeInputPad.prototype.processOk = function() {

	this.onCodeBack();
	this.onCodeOk();	
	this.showCount();			
	this.drawNum();
	this.refresh();

};


Window_CodeInputPad.prototype.callCancelHandler = function() {
	
	$gameMessage.clear();
	$gameScreen.erasePicture(99);
	
	this.codeClear();	
    this._messageWindow.terminateMessage();
    this.close();

};