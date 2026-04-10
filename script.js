// Инициализируем холст
const canvas = document.getElementById('myCanvas');	
const ctx = canvas.getContext('2d');

// Музыка и звуки	
const sound01 = document.getElementById('sound01');	
const sound02 = document.getElementById('sound02');
const sound03 = document.getElementById('sound03');
const sound04 = document.getElementById('sound04');
const shot1 = document.getElementById('shot1');
const shot2 = document.getElementById('shot2');
const shot3 = document.getElementById('shot3');
const shot4 = document.getElementById('shot4');
const shot5 = document.getElementById('shot5');
const shot6 = document.getElementById('shot6');
const shot7 = document.getElementById('shot7');
const shot8 = document.getElementById('shot8');
const shot9 = document.getElementById('shot9');
const shot10 = document.getElementById('shot10');
const shot_h1 = document.getElementById('shot_h1');
const shot_h2 = document.getElementById('shot_h2');
const shot_h3 = document.getElementById('shot_h3');
const shot_h4 = document.getElementById('shot_h4');
const shot_h5 = document.getElementById('shot_h5');
const shot_h6 = document.getElementById('shot_h6');
const shot_h7 = document.getElementById('shot_h7');
const shot_h8 = document.getElementById('shot_h8');
const shot_h9 = document.getElementById('shot_h9');
const shot_h10 = document.getElementById('shot_h10');

// Текстуры и спрайты
const temp_pic = new Image();
const wall_textures1 = new Image();
const wall_textures2 = new Image();
const automat = new Image();
const weapon = new Image();
const panel = new Image();
const face = new Image();
const sprite_sheet1 = new Image();
const sprite_sheet2 = new Image();
const hell_back = new Image();

// Константы
const SCREEN_HEIGHT = 1000;
const SCREEN_WIDTH = 1600;
const BORDER = 1000;
const STEP = 256;
const NUMBER_OF_RAYS = 1700;
const PI_DIVIDE = 6;
const ITERATIONS = 100;
const SCREEN_SIDE = 100;
const BMP_LENGTH = 1000;
const MOVE_SPEED = 180;
const ENEMY_MOVE_SPEED = 60;
const ENEMY_FIRE_RANGE = 6000;
const ROTATE_SPEED = 5;
const ARRAY_SIZE = 60;
const TEXT_POSITION_ON_MAP = 980;
const AUTOMAT_HEIGHT = 750;
const AUTOMAT_WIDTH = 1000;
const SPRITE_NUMBER = 100;
const ENEMY_NUMBER = 40;
const SHIFT_DIST = 100;
const MAX_WAY_LENGTH = 999;
const HHH = 400000;
const SHIFT_X = 200;
const SHIFT_Y = 620;
const MAX_AMMO = 71;

// Надписи
const Stats1 = "Количество";
const Stats1_1 = "врагов:";
const Stats2 = "Ваше";
const Stats2_1 = "здоровье:";
const Stats3 = "%";
const Stats4 = "Оружие: ППШ";
const Stats5 = "Количество";
const Stats5_1 = "патронов:";
const Win_condition1 = "Поздравляем! Вы победили!!!";
const Win_condition2 = "Очень жаль! Вы проиграли!";
const Win_condition3 = "Нажмите Escape для выхода из игры.";
const Reload_string = "Перезарядка магазина...";
const Invincible_string = "Включен режим неуязвимости";
const Mode1 = "Режим - стандартный";
const Mode2 = "Режим - инферно";

const Text1_r = "Игра-стрелялка";
const Text2_r = "Кликните мышкой внутри прямоугольника, чтобы начать игру";
const Text3_r = "Вначале убедитесь, что у вас стоит английская раскладка клавиатуры";
const Text4_r = "Управление - стрелки клавиатуры, кнопки 'a', 'd' - смещение влево/вправо";
const Text5_r = "Space - стрельба, перезарядить магазин автомата - 'r', 'm' - включить/выключить режим карты";
const Text6_r = "Shift - включить/выключить режим неуязвимости";
const Text7_r = "Ctrl - переключиться из стандартного режима в режим 'Инферно'";
const Text8_r = "Восстанавливайте утраченное здоровье убийством противников";
const Text9_r = "Escape - выход из программы";

const Text1_e = "First Person Shooter in Pseudo 3D";
const Text2_e = "Click mouse inside rectangle to begin game";
const Text3_e = "First, make sure that your keyboard layout is set to English";
const Text4_e = "Use arrow keys to control, keys 'a' and 'd' - shift left/right";
const Text5_e = "Space - fire, reload weapon - 'r', 'm' - switch on/off map mode";
const Text6_e = "Shift - switch on/off invincible mode";
const Text7_e = "Ctrl - switch on/off inferno mode";
const Text8_e = "Restore lost health by killing your enemies";
const Text9_e = "Escape - exit the program";

// Цветовые константы
const CeilorBrush = "rgb(100, 100, 80)";
const FloorBrush = "rgb(50, 50, 0)";
const FloorBrush1 = "rgb(177, 0, 0)";
const YellowBrush = "rgb(200, 200, 0)";
const RedBrush = "rgb(255, 0, 0)";
const GreenBrush = "rgb(0, 255, 0)";

// Объявляем переменные
let b = " ";
let c = " ";
let d = " ";
let Pi = 3.1415926535, Alpha = 6.2; // угол зрения отсчитывается в радианах
let SinAlpha, CosAlpha, Angle, SinAngle, CosAngle, Ascr, Bscr;
let start = 0, stage = 1, stage_start = 0, hell = 0, mode_changed = 0, invincible = 0;
let Px = 1500, Py = 8000, Ray_number, map_mode = 0, divide = 16, lost_rays = 0, player_health = 100, doors_opened = 0, torch = 0;
let Ex, Ey, distance_to_sprite = 0, sprites_alive, win_condition = 0, win_text1 = 0, win_text2 = 0, fire = 0, vision = 0, ammo, reload = 0;
let button_up_pressed = 0, button_down_pressed = 0, button_right_pressed = 0, button_left_pressed = 0, button_pressed_duration = 0;
let button_right_shift_pressed = 0, button_left_shift_pressed = 0, SystemTime = 0, PreviousSystemTime = 0;

// Объявляем массивы
let Points = [];
let Angles = [];
let PointsS = [];
let ReadyToPlay = [];
let SPRITES_X_in_array = [];
let SPRITES_Y_in_array = [];
let SPRITES_X_in_fact = [];
let SPRITES_Y_in_fact = [];
let SPRITES_distance_to_screen = [];
let SPRITES_health = [];
let SPRITES_able_to_fire = [];
let SPRITES_fire = [];
let SPRITES_death = [];
let SPRITES_shift = [];
let SPRITES_start_coordinate = []; // номер луча, с которого начинается отрисовка спрайта
let SPRITES_sprite_class = []; // 1 - враг, 2 - люстра, 3 - флаг, 4 - рыцарь

let rect1_left = 0;
let rect1_top = 0;
let rect1_width = SCREEN_WIDTH;
let rect1_height = SCREEN_HEIGHT / 2;

let rect2_left = 0;
let rect2_top = SCREEN_HEIGHT / 2;
let rect2_width = SCREEN_WIDTH;
let rect2_height = SCREEN_HEIGHT;

let Reload_big_left = SCREEN_WIDTH / 2 - 210;
let Reload_big_top = SCREEN_HEIGHT - 300;
let Reload_big_width = 420;
let Reload_big_height = 50;

let Reload_small_left = SCREEN_WIDTH / 2 - 200;
let Reload_small_top = SCREEN_HEIGHT - 290;
let Reload_small_width = 400;
let Reload_small_height = 30;

let Reload_in_process_left, Reload_in_process_top, Reload_in_process_width, Reload_in_process_height;

// Инициализируем массив ROOM
let ROOM = [
	[ 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 1, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 11, 0, 0, 0, 0, 1, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 11, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 5, 5, 5, 5, 3, 5, 5, 5, 5, 1, 1, 4, 2, 4, 1, 1, 1, 1, 1, 1, 1, 1, 5, 5, 5, 5, 1, 1, 4, 2, 4, 1, 1, 5, 5, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 0, 13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 0, 13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 1, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2 ],
	[ 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 0, 13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 0, 13, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 5, 5, 5, 5, 3, 5, 5, 5, 5, 5, 1, 4, 2, 4, 1, 1, 1, 1, 1, 1, 1, 1, 5, 5, 5, 5, 1, 1, 4, 2, 4, 1, 1, 5, 5, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 11, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 11, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12, 1, 1, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2 ],
	[ 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 9, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12, 1, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1 ],
	[ 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 10, 1, 1, 1, 10, 1, 1, 10, 1, 1, 10, 1, 1 ]
];
let ROOM1 = [];

// Загружаем картинки 
function LOAD_PICTURES() {
	sprite_sheet1.src = "Pics/sprites1.png";
	sprite_sheet2.src = "Pics/sprites2.png";
	wall_textures1.src = "Pics/walls1.png";
	wall_textures2.src = "Pics/walls2.png";
	automat.src = "Pics/automat.png";
	weapon.src = "Pics/weapon.png";
	panel.src = "Pics/panel.png";
	face.src = "Pics/face.png";
	hell_back.src = "Pics/hell_panorama.png";
}

// Инициализируем оставшиеся массивы
function SET_ARRAYS() {
	let i, j, k;
	for (i = 0; i < NUMBER_OF_RAYS + 2; i++) {
		Points[i] = [];
		for (j = 0; j < 6; j++) {
			Points[i][j] = [];
		}
	}
	
	for (i = 0; i < NUMBER_OF_RAYS + 2; i++) {
		Angles[i] = [];
		for (j = 0; j < 3; j++) {
			Points[i][j] = [];
		}
	}
	
	for (i = 0; i < SPRITE_NUMBER; i++) {
		PointsS[i] = [];
		for (j = 0; j < NUMBER_OF_RAYS + 2; j++) {
			PointsS[i][j] = [];
			for (k = 0; k < 3; k++) {
				PointsS[i][j][k] = [];
			}
		}
	}

	for (i = 0; i < SPRITE_NUMBER; i++) for (j = 0; j < NUMBER_OF_RAYS + 2; j++) for (k = 0; k < 3; k++) PointsS[i][j][k] = 0;

	for (i = 0; i < 10; i++) ReadyToPlay[i] = [];
	for (i = 0; i < 10; i++) ReadyToPlay[i] = 0;
	
	for (i = 0; i < SPRITE_NUMBER; i++) {
		SPRITES_X_in_array[i] = [];
		SPRITES_Y_in_array[i] = [];
		SPRITES_X_in_fact[i] = [];
		SPRITES_Y_in_fact[i] = [];
		SPRITES_distance_to_screen[i] = [];
		SPRITES_health[i] = [];
		SPRITES_able_to_fire[i] = [];
		SPRITES_fire[i] = [];
		SPRITES_death[i] = [];
		SPRITES_shift[i] = [];
		SPRITES_start_coordinate[i] = [];
		SPRITES_sprite_class[i] = []; // 1 - враг, 2 - люстра, 3 - флаг, 4 - рыцарь
	}
	
	for (i = 0; i < SPRITE_NUMBER; i++) {
		SPRITES_X_in_array[i] = 0;
		SPRITES_Y_in_array[i] = 0;
		SPRITES_X_in_fact[i] = 0;
		SPRITES_Y_in_fact[i] = 0;
		SPRITES_distance_to_screen[i] = 0;
		SPRITES_health[i] = 0;
		SPRITES_able_to_fire[i] = 0;
		SPRITES_fire[i] = 0;
		SPRITES_death[i] = 0;
		SPRITES_shift[i] = 0;
		SPRITES_start_coordinate[i] = 0;
		SPRITES_sprite_class[i] = 0;
	}
	
	for (i = 0; i < ARRAY_SIZE; i++) {
		ROOM1[i] = [];
		for (j = 0; j < ARRAY_SIZE; j++) {
			ROOM1[i][j] = [];
		}
	}
	
	for (i = 0; i < ARRAY_SIZE; i++) for (j = 0; j < ARRAY_SIZE; j++) ROOM1[i][j] = 0;
}	

// Заполним массивы спрайтов
function SET_SPRITES() {
	let i, j, count = ENEMY_NUMBER;
	for (i = 0; i < ENEMY_NUMBER - 20; i++) {
		SPRITES_X_in_array[i] = 46;
		SPRITES_Y_in_array[i] = 20 + i;
		SPRITES_health[i] = 100;
		SPRITES_sprite_class[i] = 1;
	}
	for (i = ENEMY_NUMBER - 20; i < ENEMY_NUMBER - 10; i++) {		
		SPRITES_X_in_array[i] = i;
		SPRITES_Y_in_array[i] = 5;
		SPRITES_health[i] = 100;
		SPRITES_sprite_class[i] = 1;
	}
	for (i = ENEMY_NUMBER - 10; i < ENEMY_NUMBER; i++) {
		SPRITES_X_in_array[i] = i - 10;
		SPRITES_Y_in_array[i] = 55;
		SPRITES_health[i] = 100;
		SPRITES_sprite_class[i] = 1;
	}
	for (i = 0; i < ARRAY_SIZE; i++) {
		for (j = 0; j < ARRAY_SIZE; j++) {
			if (ROOM[i][j] == 11) {
				SPRITES_X_in_array[count] = j;
				SPRITES_Y_in_array[count] = i;
				SPRITES_sprite_class[count] = 2;
				ROOM[i][j] = 0;
				count++;
			}
			if (ROOM[i][j] == 12) {
				SPRITES_X_in_array[count] = j;
				SPRITES_Y_in_array[count] = i;
				SPRITES_sprite_class[count] = 3;
				ROOM[i][j] = 0;
				count++;
			}
			if (ROOM[i][j] == 13) {
				SPRITES_X_in_array[count] = j;
				SPRITES_Y_in_array[count] = i;
				SPRITES_sprite_class[count] = 4;
				ROOM[i][j] = 0;
				count++;
			}
		}
	}
}

// Нижеследующая функция нужна для аккуратного выведения цифр
function CONVERT_NUMBER(Num) {
	let hundreds;

	if (Math.trunc(Num / 100) == 0) hundreds = 0;
	if (Math.trunc(Num / 100) == 1) hundreds = 1;
	if (Math.trunc(Num / 100) == 2) hundreds = 2;
	if (Math.trunc(Num / 100) == 3) hundreds = 3;
	if (Math.trunc(Num / 100) == 4) hundreds = 4;
	if (Math.trunc(Num / 100) == 5) hundreds = 5;
	if (Math.trunc(Num / 100) == 6) hundreds = 6;
	if (Math.trunc(Num / 100) == 7) hundreds = 7;
	if (Math.trunc(Num / 100) == 8) hundreds = 8;
	if (Math.trunc(Num / 100) == 9) hundreds = 9;

	if (hundreds == 0) b = "0";
	if (hundreds == 1) b = "1";
	if (hundreds == 2) b = "2";
	if (hundreds == 3) b = "3";
	if (hundreds == 4) b = "4";
	if (hundreds == 5) b = "5";
	if (hundreds == 6) b = "6";
	if (hundreds == 7) b = "7";
	if (hundreds == 8) b = "8";
	if (hundreds == 9) b = "9";

	if (Math.trunc((Num - hundreds * 100) / 10) == 0) c = "0";
	if (Math.trunc((Num - hundreds * 100) / 10) == 1) c = "1";
	if (Math.trunc((Num - hundreds * 100) / 10) == 2) c = "2";
	if (Math.trunc((Num - hundreds * 100) / 10) == 3) c = "3";
	if (Math.trunc((Num - hundreds * 100) / 10) == 4) c = "4";
	if (Math.trunc((Num - hundreds * 100) / 10) == 5) c = "5";
	if (Math.trunc((Num - hundreds * 100) / 10) == 6) c = "6";
	if (Math.trunc((Num - hundreds * 100) / 10) == 7) c = "7";
	if (Math.trunc((Num - hundreds * 100) / 10) == 8) c = "8";
	if (Math.trunc((Num - hundreds * 100) / 10) == 9) c = "9";

	if (Math.trunc(Num % 10) == 0) d = "0";
	if (Math.trunc(Num % 10) == 1) d = "1";
	if (Math.trunc(Num % 10) == 2) d = "2";
	if (Math.trunc(Num % 10) == 3) d = "3";
	if (Math.trunc(Num % 10) == 4) d = "4";
	if (Math.trunc(Num % 10) == 5) d = "5";
	if (Math.trunc(Num % 10) == 6) d = "6";
	if (Math.trunc(Num % 10) == 7) d = "7";
	if (Math.trunc(Num % 10) == 8) d = "8";
	if (Math.trunc(Num % 10) == 9) d = "9";
}

function CHECK(Y, X) {
	let a_1; // точка сверху и слева от точки падения
	let a_2; // точка сверху от точки падения
	let a_3; // точка сверху и справа от точки падения
	let a_4; // точка справа от точки падения
	let a_5; // точка справа и снизу от точки падения
	let a_6; // точка снизу от точки падения
	let a_7; // точка снизу и слева от точки падения
	let a_8; // точка слева от точки падения

	a_1 = ROOM[Math.trunc((Y - 1) / STEP)][Math.trunc((X - 1) / STEP)];
	a_2 = ROOM[Math.trunc((Y - 1) / STEP)][Math.trunc(X / STEP)];
	a_3 = ROOM[Math.trunc((Y - 1) / STEP)][Math.trunc((X + 1) / STEP)];
	a_4 = ROOM[Math.trunc(Y / STEP)][Math.trunc((X + 1) / STEP)];
	a_5 = ROOM[Math.trunc((Y + 1) / STEP)][Math.trunc((X + 1) / STEP)];
	a_6 = ROOM[Math.trunc((Y + 1) / STEP)][Math.trunc(X / STEP)];
	a_7 = ROOM[Math.trunc((Y + 1) / STEP)][Math.trunc((X - 1) / STEP)];
	a_8 = ROOM[Math.trunc(Y / STEP)][Math.trunc((X - 1) / STEP)];

	if (a_1 != 0 || a_2 != 0 || a_3 != 0 || a_4 != 0 || a_5 != 0 || a_6 != 0 || a_7 != 0 || a_8 != 0) return 1;

	return 0;
}

function RAY_HIT(Y, X) {
	let finish = 0;
	let a_1; // точка сверху и слева от точки падения
	let a_2; // точка сверху от точки падения
	let a_3; // точка сверху и справа от точки падения
	let a_4; // точка справа от точки падения
	let a_5; // точка справа и снизу от точки падения
	let a_6; // точка снизу от точки падения
	let a_7; // точка снизу и слева от точки падения
	let a_8; // точка слева от точки падения

	a_1 = ROOM[Math.trunc((Y - 1) / STEP)][Math.trunc((X - 1) / STEP)];
	a_2 = ROOM[Math.trunc((Y - 1) / STEP)][Math.trunc(X / STEP)];
	a_3 = ROOM[Math.trunc((Y - 1) / STEP)][Math.trunc((X + 1) / STEP)];
	a_4 = ROOM[Math.trunc(Y / STEP)][Math.trunc((X + 1) / STEP)];
	a_5 = ROOM[Math.trunc((Y + 1) / STEP)][Math.trunc((X + 1) / STEP)];
	a_6 = ROOM[Math.trunc((Y + 1) / STEP)][Math.trunc(X / STEP)];
	a_7 = ROOM[Math.trunc((Y + 1) / STEP)][Math.trunc((X - 1) / STEP)];
	a_8 = ROOM[Math.trunc(Y / STEP)][Math.trunc((X - 1) / STEP)];

	Points[Ray_number][0] = X;
	Points[Ray_number][1] = Y;

	// выясним конкретно, куда падает луч
	// левый верхний угол
	if (a_1 == 0 && a_2 == 0 && a_3 == 0 && a_4 != 0 && a_5 != 0 && a_6 != 0 && a_7 == 0 && a_8 == 0 && finish == 0) {
		if (Py < Y) Points[Ray_number][3] = STEP;
		if (Py >= Y) Points[Ray_number][3] = 0;
		Points[Ray_number][4] = a_4;
		finish = 1;
	}
	// верхняя грань
	if (a_1 == 0 && a_2 == 0 && a_3 == 0 && a_4 != 0 && a_5 != 0 && a_6 != 0 && a_7 != 0 && a_8 != 0 && finish == 0) {
		Points[Ray_number][3] = STEP - X % STEP;
		Points[Ray_number][4] = a_4;
		finish = 1;
	}
	// правый верхний угол
	if (a_1 == 0 && a_2 == 0 && a_3 == 0 && a_4 == 0 && a_5 == 0 && a_6 == 0 && a_7 != 0 && a_8 != 0 && finish == 0) {
		if (Px <= X) Points[Ray_number][3] = 0;
		if (Px > X) Points[Ray_number][3] = STEP;
		Points[Ray_number][4] = a_7;
		finish = 1;
	}
	// правая грань
	if (a_1 != 0 && a_2 == 0 && a_3 == 0 && a_4 == 0 && a_5 == 0 && a_6 == 0 && a_7 != 0 && a_8 != 0 && finish == 0) {
		Points[Ray_number][3] = STEP - Y % STEP;
		Points[Ray_number][4] = a_1;
		finish = 1;
	}
	// правый нижний угол
	if (a_1 != 0 && a_2 == 0 && a_3 == 0 && a_4 == 0 && a_5 == 0 && a_6 == 0 && a_7 == 0 && a_8 == 0 && finish == 0) {
		if (Py > Y) Points[Ray_number][3] = STEP;
		if (Py <= Y) Points[Ray_number][3] = 0;
		Points[Ray_number][4] = a_1;
		finish = 1;
	}
	// нижняя грань
	if (a_1 != 0 && a_2 != 0 && a_3 != 0 && a_4 == 0 && a_5 == 0 && a_6 == 0 && a_7 == 0 && a_8 == 0 && finish == 0) {
		Points[Ray_number][3] = X % STEP;
		Points[Ray_number][4] = a_1;
		finish = 1;
	}
	// левый нижний угол
	if (a_1 == 0 && a_2 != 0 && a_3 != 0 && a_4 == 0 && a_5 == 0 && a_6 == 0 && a_7 == 0 && a_8 == 0 && finish == 0) {
		if (Px < X) Points[Ray_number][3] = STEP;
		if (Px >= X) Points[Ray_number][3] = 0;
		Points[Ray_number][4] = a_2;
		finish = 1;
	}
	// левая грань
	if (a_1 == 0 && a_2 != 0 && a_3 != 0 && a_4 != 0 && a_5 != 0 && a_6 != 0 && a_7 == 0 && a_8 == 0 && finish == 0) {
		Points[Ray_number][3] = Y % STEP;
		Points[Ray_number][4] = a_2;
		finish = 1;
	}
	Ray_number++;
}

// для всех функций AAA теперь нужно найти x-координату относительно левого торца стены 
function AAA1() {
	// Функция AAA1 пускает лучи горизонтально вправо
	let i, x, y, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 1; i < ITERATIONS; i++) {
		x = Math.trunc(current_x / STEP + i) * STEP;
		y = current_y;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function AAA2(AA, BB) {
	// Функция AAA2 пускает лучи вправо вверх
	let i, x, y, integer_x_right, integer_y_up, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 0; i < ITERATIONS; i++) {
		integer_x_right = Math.trunc(current_x / STEP) + 1;
		if (current_y % STEP != 0) integer_y_up = Math.trunc(current_y / STEP);
		if (current_y % STEP == 0) integer_y_up = Math.trunc(current_y / STEP) - 1;

		x = integer_x_right * STEP;
		y = Math.trunc(AA * x + BB);
		if (y < current_y && y < integer_y_up * STEP) {
			y = integer_y_up * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function AAA3() {
	// Функция AAA3 пускает лучи вертикально вверх
	let i, x, y, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 0; i < ITERATIONS; i++) {
		x = current_x;
		y = (Math.trunc(current_y / STEP) - i) * STEP;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function AAA4(AA, BB) {
	// Функция AAA4 пускает лучи влево вверх
	let i, x, y, integer_x_left, integer_y_up, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 0; i < ITERATIONS; i++) {
		if (current_x % STEP != 0) integer_x_left = Math.trunc(current_x / STEP);
		if (current_x % STEP == 0) integer_x_left = Math.trunc(current_x / STEP) - 1;
		if (current_y % STEP != 0) integer_y_up = Math.trunc(current_y / STEP);
		if (current_y % STEP == 0) integer_y_up = Math.trunc(current_y / STEP) - 1;

		x = integer_x_left * STEP;
		y = Math.trunc(AA * x + BB);
		if (y < current_y && y < integer_y_up * STEP) {
			y = integer_y_up * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function AAA5() {
	// Функция AAA5 пускает лучи горизонтально влево
	let i, x, y, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 0; i < ITERATIONS; i++) {
		x = Math.trunc(current_x / STEP - i) * STEP;
		y = current_y;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function AAA6(AA, BB) {
	// Функция AAA6 пускает лучи влево вниз
	let i, x, y, integer_x_left, integer_y_down, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 0; i < ITERATIONS; i++) {
		if (current_x % STEP != 0) integer_x_left = Math.trunc(current_x / STEP);
		if (current_x % STEP == 0) integer_x_left = Math.trunc(current_x / STEP) - 1;
		integer_y_down = Math.trunc(current_y / STEP) + 1;

		x = integer_x_left * STEP;
		y = Math.trunc(AA * x + BB);
		if (y > current_y && y > integer_y_down * STEP) {
			y = integer_y_down * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function AAA7() {
	// Функция AAA7 пускает лучи вертикально вниз
	let i, x, y, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 1; i < ITERATIONS; i++) {
		x = current_x;
		y = (Math.trunc(current_y / STEP) + i) * STEP;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function AAA8(AA, BB) {
	// Функция AAA8 пускает лучи вправо вниз
	let i, x, y, integer_x_right, integer_y_down, current_x, current_y;
	current_x = Px;
	current_y = Py;
	for (i = 0; i < ITERATIONS; i++) {
		integer_x_right = Math.trunc(current_x / STEP) + 1;
		integer_y_down = Math.trunc(current_y / STEP) + 1;

		x = integer_x_right * STEP;
		y = Math.trunc(AA * x + BB);
		if (y > current_y && y > integer_y_down * STEP) {
			y = integer_y_down * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) {
			RAY_HIT(y, x);
			break;
		}
	}
}

function FIND_DISTANCE(X, Y) {
	let Aper, Bper;
	let PerX, PerY;

	// вначале рассмотрим случай, когда прямая экрана проекций 
	// не перпендикулярна оси X
	if (SinAlpha != 0) {
		Ascr = CosAlpha / SinAlpha;
		Bscr = Py - Ascr * Px;
		// находим коэффициент A прямой перпендикуляра при условии, что 
		// прямая экрана проекций не параллельна оси X
		if (Ascr != 0) {
			Aper = -1 / Ascr;
			Bper = Y - Aper * X;
			// находим пересечение прямой и перпендикуляра
			// y = (a1 * b2 - a2 * b1) / (a1 - a2)
			// x = (b2 - b1) / (a1 - a2)
			PerY = Math.trunc((Ascr * Bper - Aper * Bscr) / (Ascr - Aper));
			PerX = Math.trunc((Bper - Bscr) / (Ascr - Aper));
		}
		// теперь находим коэффициент A прямой перпендикуляра при условии, что
		// прямая экрана проекций параллельна оси X
		if (Ascr == 0) {
			PerX = X;
			PerY = Py;
		}
	}
	// теперь рассмотрим случай, когда когда прямая экрана проекций
	// перпендикулярна оси X
	if (SinAlpha == 0) {
		PerY = Y;
		PerX = Px;
	}
	return Math.trunc(Math.sqrt((X - PerX) * (X - PerX) + (Y - PerY) * (Y - PerY)));
}

function RAYCAST_WALLS() {
	let i;
	let Temp, SinTemp, CosTemp, A = 0, B = 0;

	Ray_number = 0;
	SinAlpha = Math.sin(Alpha);
	CosAlpha = Math.cos(Alpha);

	for (i = 0; i < NUMBER_OF_RAYS + 2; i++) {
		Points[i][0] = 0; // x - координата падения луча на стенку
		Points[i][1] = 0; // y - координата падения луча на стенку
		Points[i][2] = 0; // длина перпендикуляра, проведенного из точки падения на экран проекций
		Points[i][3] = 0; // относительная x - координата падения луча от левого торца стенки
		Points[i][4] = 0; // индикатор текстуры стенки
		Points[i][5] = 0; // количество 'потерянных лучей' для данного i
	}

	// пускаем лучи начиная от левой границы поля зрения по часовой стрелке
	for (i = 0; i < NUMBER_OF_RAYS + 1; i++) {
		Temp = Alpha + Pi / PI_DIVIDE - i * Pi / (PI_DIVIDE * (NUMBER_OF_RAYS - 1) / 2);
		//if (Temp < 0) Temp = 2 * Pi - Temp;
		SinTemp = Math.sin(Temp);
		CosTemp = Math.cos(Temp);
		Angles[i][0] = Temp;
		Angles[i][1] = SinTemp;
		Angles[i][2] = CosTemp;
		if (CosTemp != 0) {
			A = -SinTemp / CosTemp;
			B = Py - A * Px;
		}
		// Функция AAA1 пускает лучи горизонтально вправо
		if (Temp == 0 || Temp == 2 * Pi) AAA1();
		// Функция AAA2 пускает лучи вправо вверх
		if (SinTemp > 0 && SinTemp <= 1 && CosTemp > 0 && CosTemp <= 1) AAA2(A, B);
		// Функция AAA3 пускает лучи вертикально вверх
		if (Temp == Pi / 2) AAA3();
		// Функция AAA4 пускает лучи влево вверх
		if (SinTemp > 0 && SinTemp <= 1 && CosTemp >= -1 && CosTemp < 0) AAA4(A, B);
		// Функция AAA5 пускает лучи горизонтально влево
		if (Temp == Pi) AAA5();
		// Функция AAA6 пускает лучи влево вниз
		if (SinTemp >= -1 && SinTemp < 0 && CosTemp >= -1 && CosTemp < 0) AAA6(A, B);
		// Функция AAA7 пускает лучи вертикально вниз
		if (Temp == 3 * Pi / 2) AAA7();
		// Функция AAA8 пускает лучи вправо вниз
		if (SinTemp >= -1 && SinTemp < 0 && CosTemp > 0 && CosTemp <= 1) AAA8(A, B);
	}

	// теперь нужно найти длину перпендикуляров, 
	// проведенных из точек падения лучей на стены к прямой экрана проекций
	for (i = 0; i < NUMBER_OF_RAYS + 2; i++) {
		if (Points[i][0] == 0) break;
		Points[i][2] = FIND_DISTANCE(Points[i][0], Points[i][1]);
	}
}

function FIND_ANGLE(X0, Y0, XX, YY) {
	let abs1, abs2, Range;
	abs1 = X0 - XX;
	abs2 = Y0 - YY;
	Range = Math.sqrt(abs1 * abs1 + abs2 * abs2);

	// первый случай - точка отсчета угла находится в первом квадранте относительно стартовой точки 	
	if (XX >= X0 && YY < Y0) {
		SinAngle = abs2 / Range;
		CosAngle = -(abs1 / Range);
		Angle = Math.asin(SinAngle);
	}
	// второй случай - точка отсчета угла находится во втором квадранте относительно стартовой точки
	if (XX >= X0 && YY >= Y0) {
		SinAngle = abs2 / Range;
		CosAngle = -(abs1 / Range);
		Angle = 2 * Pi - Math.acos(CosAngle);
	}
	// третий случай - точка отсчета угла находится в третьем квадранте относительно стартовой точки
	if (XX < X0 && YY >= Y0) {
		SinAngle = abs2 / Range;
		CosAngle = -(abs1 / Range);
		Angle = Pi - Math.asin(SinAngle);
	}
	// четвертый случай - точка отсчета угла находится в четвертом квадранте относительно стартовой точки
	if (XX < X0 && YY < Y0) {
		SinAngle = abs2 / Range;
		CosAngle = -(abs1 / Range);
		Angle = Pi - Math.asin(SinAngle);
	}
}

function SORT_SPRITES_BY_DISTANCE() {
	let i, temp1, temp2, temp3, temp4, temp5, temp6, temp7, temp8, temp9, temp10, temp11, temp12;

	// для начала определим координаты местоположения спрайтов
	for (i = 0; i < SPRITE_NUMBER; i++) {
		if (SPRITES_X_in_array[i] == 0) break;
		if (SPRITES_shift[i] == 0) {
			SPRITES_X_in_fact[i] = Math.trunc(SPRITES_X_in_array[i] * STEP + STEP / 2);
			SPRITES_Y_in_fact[i] = Math.trunc(SPRITES_Y_in_array[i] * STEP + STEP / 2);
		}
		if (SPRITES_shift[i] >= 0 && SPRITES_shift[i] < 10) {
			SPRITES_X_in_fact[i] = Math.trunc(SPRITES_X_in_array[i] * STEP + STEP / 2);
			SPRITES_Y_in_fact[i] = Math.trunc(SPRITES_Y_in_array[i] * STEP + STEP / 2 - SPRITES_shift[i] * (STEP / 8));
		}
		if (SPRITES_shift[i] >= 10 && SPRITES_shift[i] < 20) {
			SPRITES_X_in_fact[i] = Math.trunc(SPRITES_X_in_array[i] * STEP + STEP / 2 + (SPRITES_shift[i] - 10) * (STEP / 8));
			SPRITES_Y_in_fact[i] = Math.trunc(SPRITES_Y_in_array[i] * STEP + STEP / 2);
		}
		if (SPRITES_shift[i] >= 20 && SPRITES_shift[i] < 30) {
			SPRITES_X_in_fact[i] = Math.trunc(SPRITES_X_in_array[i] * STEP + STEP / 2);
			SPRITES_Y_in_fact[i] = Math.trunc(SPRITES_Y_in_array[i] * STEP + STEP / 2 + (SPRITES_shift[i] - 20) * (STEP / 8));
		}
		if (SPRITES_shift[i] >= 30 && SPRITES_shift[i] < 40) {
			SPRITES_X_in_fact[i] = Math.trunc(SPRITES_X_in_array[i] * STEP + STEP / 2 - (SPRITES_shift[i] - 30) * (STEP / 8));
			SPRITES_Y_in_fact[i] = Math.trunc(SPRITES_Y_in_array[i] * STEP + STEP / 2);
		}
	}
	for (i = 0; i < SPRITE_NUMBER - 1; i++) {
		if (SPRITES_X_in_array[i + 1] == 0) break;
		if (SPRITES_distance_to_screen[i] > SPRITES_distance_to_screen[i + 1]) {
			temp1 = SPRITES_X_in_fact[i];
			temp2 = SPRITES_Y_in_fact[i];
			temp3 = SPRITES_distance_to_screen[i];
			temp4 = SPRITES_fire[i];
			temp5 = SPRITES_death[i];
			temp6 = SPRITES_able_to_fire[i];
			temp7 = SPRITES_health[i];
			temp8 = SPRITES_X_in_array[i];
			temp9 = SPRITES_Y_in_array[i];
			temp10 = SPRITES_shift[i];
			temp11 = SPRITES_sprite_class[i];
			temp12 = SPRITES_start_coordinate[i];
			SPRITES_X_in_fact[i] = SPRITES_X_in_fact[i + 1];
			SPRITES_Y_in_fact[i] = SPRITES_Y_in_fact[i + 1];
			SPRITES_distance_to_screen[i] = SPRITES_distance_to_screen[i + 1];
			SPRITES_fire[i] = SPRITES_fire[i + 1];
			SPRITES_death[i] = SPRITES_death[i + 1];
			SPRITES_able_to_fire[i] = SPRITES_able_to_fire[i + 1];
			SPRITES_health[i] = SPRITES_health[i + 1];
			SPRITES_X_in_array[i] = SPRITES_X_in_array[i + 1];
			SPRITES_Y_in_array[i] = SPRITES_Y_in_array[i + 1];
			SPRITES_shift[i] = SPRITES_shift[i + 1];
			SPRITES_sprite_class[i] = SPRITES_sprite_class[i + 1];
			SPRITES_start_coordinate[i] = SPRITES_start_coordinate[i + 1];
			SPRITES_X_in_fact[i + 1] = temp1;
			SPRITES_Y_in_fact[i + 1] = temp2;
			SPRITES_distance_to_screen[i + 1] = temp3;
			SPRITES_fire[i + 1] = temp4;
			SPRITES_death[i + 1] = temp5;
			SPRITES_able_to_fire[i + 1] = temp6;
			SPRITES_health[i + 1] = temp7;
			SPRITES_X_in_array[i + 1] = temp8;
			SPRITES_Y_in_array[i + 1] = temp9;
			SPRITES_shift[i + 1] = temp10;
			SPRITES_sprite_class[i + 1] = temp11;
			SPRITES_start_coordinate[i + 1] = temp12;
			i = -1;
		}
	}
}

function CHECK_CONDITION() {
	let finish = 0;
	if (Alpha == 0) if (Angle <= Pi / 3 && Angle >= 5 * Pi / 3) return 1;
	if (Alpha == 5 * Pi / 3) if (Angle <= 2 * Pi && Angle >= 4 * Pi / 3) return 1;

	if (Alpha > 0 && Alpha < Pi / 3)
		if (Angle <= Alpha + Pi / 3 && Angle >= 0)
			return 1;
	if (Alpha > 0 && Alpha < Pi / 3)
		if (Angle >= 5 * Pi / 3 + Alpha && Angle <= 2 * Pi)
			return 1;
	if (Alpha >= Pi / 3 && Alpha < 5 * Pi / 3)
		if (Angle <= Alpha + Pi / 3 && Angle >= Alpha - Pi / 3)
			return 1;
	if (Alpha > 5 * Pi / 3 && Alpha <= 2 * Pi)
		if (Angle <= Alpha - 5 * Pi / 3 && Angle >= 0)
			return 1;
	if (Alpha > 5 * Pi / 3 && Alpha <= 2 * Pi)
		if (Angle >= Alpha - Pi / 3 && Angle <= 2 * Pi)
			return 1;
	return 0;
}

function RAYCAST_SPRITES(NN) {
	let Aenemy, Benemy, Temp, SinTemp, CosTemp, Aray, Bray;
	let i, IntX, IntY, number = 0, first_ray = 0, finish;
	let Lcurrent, Lprevious;

	// рассчитаем расстояние до спрайта
	Ex = SPRITES_X_in_fact[NN];
	Ey = SPRITES_Y_in_fact[NN];
	distance_to_sprite = FIND_DISTANCE(Ex, Ey);
	SPRITES_distance_to_screen[NN] = distance_to_sprite;
	SPRITES_start_coordinate[NN] = 0;

	for (i = 0; i < NUMBER_OF_RAYS + 2; i++) {
		PointsS[NN][i][0] = 0; // x - координата пересечения луча с прямой отрисовки спрайтов
		PointsS[NN][i][1] = 0; // y - координата пересечения луча с прямой отрисовки спрайтов
		PointsS[NN][i][2] = 0; // относительная x - координата падения луча от точки E
	}

	// определим угол от игрока до точки местопложения врага (Ex, Ey), назовем его Angle	
	// делается это функцией FIND_ANGLE
	FIND_ANGLE(Px, Py, Ex, Ey);
	//if (Angle > 2 * Pi) Angle = Angle - 2 * Pi;

	// проведем через точку местоположения врага прямую, параллельную экрану проекций
	// пусть она будет называться "прямая отрисовки спрайта"
	// нам нужно найти те лучи из массива Points, которые пересекают "прямую отрисовки спрайта"
	// на расстоянии не более BMP_ENEMY_LENGTH / 2 справа или слева от точки (Ex, Ey)
	// тут возникает первое условие: угол Angle должен отличаться не больше и не меньше чем на Pi / 3 от Alpha
	// это условие проверяется функцией CHECK_CONDITION
	if (CHECK_CONDITION() == 1) {
		for (i = 0; i < NUMBER_OF_RAYS + 1; i++) {
			Temp = Angles[i][0];
			//if (Temp < 0) Temp = 2 * Pi - Temp;
			
			// расстояние до врага должно быть меньше точки Texture RayHit для соответствующего луча
			if (Points[i][2] > distance_to_sprite) {
				SinTemp = Angles[i][1];
				CosTemp = Angles[i][2];
				IntX = 0;
				IntY = 0;
				// рассмотрим случай, когда "прямая отрисовки спрайта" не параллельна оси y
				if (SinAlpha != 0) {
					Aenemy = Ascr;
					Benemy = Ey - Aenemy * Ex;
					// вначале рассмотрим случай, когда луч не параллелен оси y
					if (CosTemp != 0) {
						Aray = -SinTemp / CosTemp;
						Bray = Py - Aray * Px;
						// напомню расчет пересечения двух прямых:
						// y = (a1 * b2 - a2 * b1) / (a1 - a2)
						// x = (b2 - b1) / (a1 - a2)
						IntY = Math.trunc((Aenemy * Bray - Aray * Benemy) / (Aenemy - Aray));
						IntX = Math.trunc((Bray - Benemy) / (Aenemy - Aray));
						// заносим точку пересечения в массив
						PointsS[NN][i][0] = IntX;
						PointsS[NN][i][1] = IntY;
					}
					// теперь рассмотрим случай, когда луч параллелен оси y
					if (CosTemp == 0) {
						IntX = Px;
						IntY = Math.trunc(Ey - Aenemy * Px);
						PointsS[NN][i][0] = IntX;
						PointsS[NN][i][1] = IntY;
					}
				}
				// теперь рассмотрим случай, когда "прямая отрисовки спрайта" параллельна оси y
				if (SinAlpha == 0) {
					// вначале рассмотрим случай, когда луч не параллелен оси y
					if (CosTemp != 0) {
						Aray = -SinTemp / CosTemp;
						Bray = Py - Aray * Px;
						// напомню расчет пересечения двух прямых:
						// y = (a1 * b2 - a2 * b1) / (a1 - a2)
						// x = (b2 - b1) / (a1 - a2)
						IntY = Ey;
						if (SinTemp != 0) IntX = Math.trunc((IntY - Bray) / Aray);
						if (SinTemp == 0) IntX = Px;
						// заносим точку пересечения в массив
						PointsS[NN][i][0] = IntX;
						PointsS[NN][i][1] = IntY;
					}
					// а если луч параллелен оси y, то они с "прямой отрисовки спрайта" вообще не пересекаются
				}

				// запомним абсолютное расстояние до точки E
				Lcurrent = Math.trunc(Math.sqrt((Ex - IntX) * (Ex - IntX) + (Ey - IntY) * (Ey - IntY)));

				// теперь сравним это расстояние с STEP / 2	
				if (Lcurrent <= STEP / 2) {

					// первый луч
					finish = 0;
					if (first_ray == 0) {
						// если точка находится на расстоянии не больше BMP_ENEMY_LENGTH / 2 от врага, 
						// то она попадает в пределы спрайта отрисовки
						// нужно только понять, справа она или слева от врага и запомнить 
						// ее относительную координату от левой границы спрайта

						// первый вариант: Temp > Angle, Angle меньше Pi, Temp меньше Pi - точка расположена слева от врага
						if (Temp > Angle && Temp < Pi && Angle < Pi) number = STEP / 2 - Lcurrent;
						// второй вариант: Temp > Angle, Angle меньше Pi, Temp больше Pi - точка расположена справа от врага
						if (Temp > Angle && Temp > Pi && Angle < Pi) number = STEP / 2 + Lcurrent;
						// третий вариант: Temp > Angle, Angle больше Pi, Temp больше Pi - точка расположена слева от врага
						if (Temp > Angle && Temp > Pi && Angle > Pi) number = STEP / 2 - Lcurrent;
						// четвертый вариант: Temp < Angle, Angle меньше Pi, Temp меньше Pi - точка расположена справа от врага
						if (Temp < Angle && Temp < Pi && Angle < Pi) number = STEP / 2 + Lcurrent;
						// пятый вариант: Temp < Angle, Angle больше Pi, Temp меньше Pi - точка расположена слева от врага
						if (Temp < Angle && Temp < Pi && Angle > Pi) number = STEP / 2 - Lcurrent;
						// шестой вариант: Temp < Angle, Angle больше Pi, Temp больше Pi - точка расположена справа от врага
						if (Temp < Angle && Temp > Pi && Angle > Pi) number = STEP / 2 + Lcurrent;

						PointsS[NN][i][2] = number;
						Lprevious = Lcurrent;
						first_ray = 1;
						finish = 1;
					}

					// последующие лучи
					if (first_ray == 1 && finish == 0) {
						if (Lcurrent < Lprevious && finish == 0) {
							number = STEP / 2 - Lcurrent;
							PointsS[NN][i][2] = number;
							Lprevious = Lcurrent;
							finish = 1;
						}
						if (Lcurrent > Lprevious && finish == 0) {
							number = STEP / 2 + Lcurrent;
							PointsS[NN][i][2] = number;
							Lprevious = Lcurrent;
							finish = 1;
						}
						if (Lcurrent == Lprevious && finish == 0) {
							PointsS[NN][i][2] = number;
							finish = 1;
						}
					}
					if (number > 0 && SPRITES_start_coordinate[NN] == 0) SPRITES_start_coordinate[NN] = i; // number;
				}
			}
		}
	}
}

function LINE_OF_FIRE_PLAYER_ENEMY(NN) {
	// эта функция будет определять, насколько свободна линия стрельбы между игроком и врагом
	if (Points[Math.trunc(NUMBER_OF_RAYS / 2)][2] > SPRITES_distance_to_screen[NN] && PointsS[NN][Math.trunc(NUMBER_OF_RAYS / 2)][2] > 66 && PointsS[NN][Math.trunc(NUMBER_OF_RAYS / 2)][2] < 170) {
		SPRITES_health[NN] -= 35;
		if (SPRITES_health[NN] <= 0) {
			sound04.play();
			SPRITES_health[NN] = 0;
			SPRITES_death[NN] = 1;
			player_health = 100;
			if (player_health > 100) player_health = 100;
		}
		return 1;
	}
	return 0;
}

function BBB1(NNNN) {
	// Функция BBB1 пускает лучи горизонтально вправо
	let i, x, y, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 1; i < ITERATIONS; i++) {
		x = Math.trunc(current_x / STEP + i) * STEP;
		y = current_y;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function BBB2(AA, BB, NNNN) {
	// Функция BBB2 пускает лучи вправо вверх
	let i, x, y, integer_x_right, integer_y_up, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 0; i < ITERATIONS; i++) {
		integer_x_right = Math.trunc(current_x / STEP) + 1;
		if (current_y % STEP != 0) integer_y_up = Math.trunc(current_y / STEP);
		if (current_y % STEP == 0) integer_y_up = Math.trunc(current_y / STEP) - 1;

		x = integer_x_right * STEP;
		y = Math.trunc(AA * x + BB);
		if (y < current_y && y < integer_y_up * STEP) {
			y = integer_y_up * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function BBB3(NNNN) {
	// Функция BBB3 пускает лучи вертикально вверх
	let i, x, y, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 0; i < ITERATIONS; i++) {
		x = current_x;
		y = (Math.trunc(current_y / STEP) - i) * STEP;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function BBB4(AA, BB, NNNN) {
	// Функция BBB4 пускает лучи влево вверх
	let i, x, y, integer_x_left, integer_y_up, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 0; i < ITERATIONS; i++) {
		if (current_x % STEP != 0) integer_x_left = Math.trunc(current_x / STEP);
		if (current_x % STEP == 0) integer_x_left = Math.trunc(current_x / STEP) - 1;
		if (current_y % STEP != 0) integer_y_up = Math.trunc(current_y / STEP);
		if (current_y % STEP == 0) integer_y_up = Math.trunc(current_y / STEP) - 1;

		x = integer_x_left * STEP;
		y = Math.trunc(AA * x + BB);
		if (y < current_y && y < integer_y_up * STEP) {
			y = integer_y_up * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function BBB5(NNNN) {
	// Функция BBB5 пускает лучи горизонтально влево
	let i, x, y, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 0; i < ITERATIONS; i++) {
		x = Math.trunc(current_x / STEP - i) * STEP;
		y = current_y;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function BBB6(AA, BB, NNNN) {
	// Функция BBB6 пускает лучи влево вниз
	let i, x, y, integer_x_left, integer_y_down, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 0; i < ITERATIONS; i++) {
		if (current_x % STEP != 0) integer_x_left = Math.trunc(current_x / STEP);
		if (current_x % STEP == 0) integer_x_left = Math.trunc(current_x / STEP) - 1;
		integer_y_down = Math.trunc(current_y / STEP) + 1;

		x = integer_x_left * STEP;
		y = Math.trunc(AA * x + BB);
		if (y > current_y && y > integer_y_down * STEP) {
			y = integer_y_down * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function BBB7(NNNN) {
	// Функция BBB7 пускает лучи вертикально вниз
	let i, x, y, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 1; i < ITERATIONS; i++) {
		x = current_x;
		y = (Math.trunc(current_y / STEP) + i) * STEP;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function BBB8(AA, BB, NNNN) {
	// Функция BBB8 пускает лучи вправо вниз
	let i, x, y, integer_x_right, integer_y_down, current_x, current_y;
	let abs1, abs2, Range;
	current_x = Ex;
	current_y = Ey;
	for (i = 0; i < ITERATIONS; i++) {
		integer_x_right = Math.trunc(current_x / STEP) + 1;
		integer_y_down = Math.trunc(current_y / STEP) + 1;

		x = integer_x_right * STEP;
		y = Math.trunc(AA * x + BB);
		if (y > current_y && y > integer_y_down * STEP) {
			y = integer_y_down * STEP;
			x = Math.trunc((y - BB) / AA);
		}
		current_x = x;
		current_y = y;
		abs1 = x - Ex;
		abs2 = y - Ey;
		Range = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));
		if (Range > distance_to_sprite) {
			SPRITES_able_to_fire[NNNN] = 1;
			break;
		}
		// проверим, падает ли луч на границу какого-нибудь блока
		if (CHECK(y, x) != 0) break;
	}
}

function LINE_OF_FIRE_ENEMY_PLAYER(NNN) {
	// эта функция будет определять, насколько свободна линия стрельбы между врагом и игроком
	// нужно пустить один-единственный луч от врага к игроку, как в методе RAYCAST_WALLS
	let Temp, SinTemp, CosTemp, A = 0, B = 0;

	FIND_ANGLE(Ex, Ey, Px, Py);
	Temp = Angle;
	SinTemp = SinAngle;
	CosTemp = CosAngle;

	if (CosTemp != 0) {
		A = -SinTemp / CosTemp;
		B = Py - A * Px;
	}
	// Функция BBB1 пускает лучи горизонтально вправо
	if (Temp == 0 || Temp == 2 * Pi) BBB1(NNN);
	// Функция BBB2 пускает лучи вправо вверх
	if (SinTemp > 0 && SinTemp <= 1 && CosTemp > 0 && CosTemp <= 1) BBB2(A, B, NNN);
	// Функция BBB3 пускает лучи вертикально вверх
	if (Temp == Pi / 2) BBB3(NNN);
	// Функция BBB4 пускает лучи влево вверх
	if (SinTemp > 0 && SinTemp <= 1 && CosTemp >= -1 && CosTemp < 0) BBB4(A, B, NNN);
	// Функция BBB5 пускает лучи горизонтально влево
	if (Temp == Pi) BBB5(NNN);
	// Функция BBB6 пускает лучи влево вниз
	if (SinTemp >= -1 && SinTemp < 0 && CosTemp >= -1 && CosTemp < 0) BBB6(A, B, NNN);
	// Функция BBB7 пускает лучи вертикально вниз
	if (Temp == 3 * Pi / 2) BBB7(NNN);
	// Функция BBB8 пускает лучи вправо вниз
	if (SinTemp >= -1 && SinTemp < 0 && CosTemp > 0 && CosTemp <= 1) BBB8(A, B, NNN);
}

// функция перемещения противника посредством числовой волны (волновой алгоритм Ли)
function FIND_WAY(num) {
	let i, j, count = 1, changes, min, FinishX, FinishY, finish = 0;
	let neighbours = [0, 0, 0, 0];
	let WAY = [];
	for (i = 0; i < MAX_WAY_LENGTH; i++) {
		WAY[i] = [];
		for (j = 0; j < 2; j++) {
			WAY[i][j] = [];
		}
	}
	for (i = 0; i < MAX_WAY_LENGTH; i++) for (j = 0; j < 2; j++) WAY[i][j] = 0;
	
	// заполняем поле числовой волной
	// 1 - начало, 999 - блок
	for (i = 0; i < ARRAY_SIZE; i++) for (j = 0; j < ARRAY_SIZE; j++) if (ROOM1[i][j] != 999) ROOM1[i][j] = 0;
	ROOM1[SPRITES_X_in_array[num]][SPRITES_Y_in_array[num]] = 1;

	FinishX = Math.trunc(Px / STEP);
	FinishY = Math.trunc(Py / STEP);
	do {
		changes = 0;
		for (i = 0; i < ARRAY_SIZE; i++) {
			for (j = 0; j < ARRAY_SIZE; j++) {
				if (ROOM1[i][j] == count) {
					if (i > 0 && ROOM1[i - 1][j] == 0) {
						ROOM1[i - 1][j] = count + 1;
						changes = 1;
					}
					if (i < ARRAY_SIZE - 1 && ROOM1[i + 1][j] == 0) {
						ROOM1[i + 1][j] = count + 1;
						changes = 1;
					}
					if (j > 0 && ROOM1[i][j - 1] == 0) {
						ROOM1[i][j - 1] = count + 1;
						changes = 1;
					}
					if (j < ARRAY_SIZE - 1 && ROOM1[i][j + 1] == 0) {
						ROOM1[i][j + 1] = count + 1;
						changes = 1;
					}
					if (i > 0 && i == FinishX - 1 && j == FinishY) finish = 1;
					if (i < ARRAY_SIZE - 1 && i == FinishX + 1 && j == FinishY) finish = 1;
					if (j > 0 && i == FinishX && j == FinishY - 1) finish = 1;
					if (j < ARRAY_SIZE - 1 && i == FinishX && j == FinishY + 1) finish = 1;
				}
				if (finish == 1) break;
			}
			if (finish == 1) break;
		}
		count++;
	} while (changes == 1 && finish == 0);

	// ищем путь
	for (i = 0; i < MAX_WAY_LENGTH; i++) {
		WAY[i][0] = 0;
		WAY[i][1] = 0;
	}
	WAY[0][0] = FinishX;
	WAY[0][1] = FinishY;

	for (count = 0; count < MAX_WAY_LENGTH; count++) {
		min = 999;
		for (i = 0; i < 4; i++) neighbours[i] = 0;
		i = WAY[count][0];
		j = WAY[count][1];

		// если соседняя клетка - точка старта, то прерываем цикл
		if (ROOM1[i][j - 1] == 1) break;
		if (ROOM1[i][j + 1] == 1) break;
		if (ROOM1[i - 1][j] == 1) break;
		if (ROOM1[i + 1][j] == 1) break;

		// заполняем массив 'neighbours' соседними числами по часовой стрелке
		if (j > 0 && ROOM1[i][j - 1] != 999) neighbours[0] = ROOM1[i][j - 1];
		if (i < ARRAY_SIZE - 1 && ROOM1[i + 1][j] != 999) neighbours[1] = ROOM1[i + 1][j];
		if (j < ARRAY_SIZE - 1 && ROOM1[i][j + 1] != 999) neighbours[2] = ROOM1[i][j + 1];
		if (i > 0 && ROOM1[i - 1][j] != 999) neighbours[3] = ROOM1[i - 1][j];

		// прерываем работу функции, если путь заблокирован
		if (neighbours[0] == 0 && neighbours[1] == 0 && neighbours[2] == 0 && neighbours[3] == 0) return 0;

		// ищем минимум
		for (i = 0; i < 4; i++) if (neighbours[i] < min && neighbours[i] != 0) min = neighbours[i];
		for (i = 0; i < 4; i++) if (neighbours[i] == min) break;

		// дополняем маршрут новой точкой движения
		if (i == 0) WAY[count + 1][0] = WAY[count][0];
		if (i == 0) WAY[count + 1][1] = WAY[count][1] - 1;
		if (i == 1) WAY[count + 1][0] = WAY[count][0] + 1;
		if (i == 1) WAY[count + 1][1] = WAY[count][1];
		if (i == 2) WAY[count + 1][0] = WAY[count][0];
		if (i == 2) WAY[count + 1][1] = WAY[count][1] + 1;
		if (i == 3) WAY[count + 1][0] = WAY[count][0] - 1;
		if (i == 3) WAY[count + 1][1] = WAY[count][1];
	}
	// смотрим, куда противник может переместиться
	// перемещение вверх
	if (WAY[count][0] == SPRITES_X_in_array[num] && WAY[count][1] < SPRITES_Y_in_array[num]) return 1;
	// перемещение вправо
	if (WAY[count][0] > SPRITES_X_in_array[num] && WAY[count][1] == SPRITES_Y_in_array[num]) return 2;
	// перемещение вниз
	if (WAY[count][0] == SPRITES_X_in_array[num] && WAY[count][1] > SPRITES_Y_in_array[num]) return 3;
	// перемещение влево
	if (WAY[count][0] < SPRITES_X_in_array[num] && WAY[count][1] == SPRITES_Y_in_array[num]) return 4;
	return 0;
}

function PLAY_SHOT_SOUNDS() {
	let i;
	for (i = 0; i < 10; i++) if (ReadyToPlay[i] == 0) break;
	ReadyToPlay[i] = 1;
	if (i == 0 && hell == 0) shot1.play();
	if (i == 1 && hell == 0) shot2.play();
	if (i == 2 && hell == 0) shot3.play();
	if (i == 3 && hell == 0) shot4.play();
	if (i == 4 && hell == 0) shot5.play();
	if (i == 5 && hell == 0) shot6.play();
	if (i == 6 && hell == 0) shot7.play();
	if (i == 7 && hell == 0) shot8.play();
	if (i == 8 && hell == 0) shot9.play();
	if (i == 9 && hell == 0) shot10.play();	
	
	if (i == 0 && hell == 1) shot_h1.play();
	if (i == 1 && hell == 1) shot_h2.play();
	if (i == 2 && hell == 1) shot_h3.play();
	if (i == 3 && hell == 1) shot_h4.play();
	if (i == 4 && hell == 1) shot_h5.play();
	if (i == 5 && hell == 1) shot_h6.play();
	if (i == 6 && hell == 1) shot_h7.play();
	if (i == 7 && hell == 1) shot_h8.play();
	if (i == 8 && hell == 1) shot_h9.play();
	if (i == 9 && hell == 1) shot_h10.play();
}

function ENEMY_MOVEMENT(NN) {
	let return_value, abs1, abs2, finish = 0;

	// рассчитаем расстояние до врага
	Ex = SPRITES_X_in_fact[NN];
	Ey = SPRITES_Y_in_fact[NN];
	abs1 = Ex - Px;
	abs2 = Ey - Py;
	distance_to_sprite = Math.trunc(Math.sqrt(abs1 * abs1 + abs2 * abs2));

	SPRITES_able_to_fire[NN] = 0;
	if (distance_to_sprite <= ENEMY_FIRE_RANGE) LINE_OF_FIRE_ENEMY_PLAYER(NN);
	if (SPRITES_able_to_fire[NN] == 0) {
		if (SPRITES_shift[NN] % 10 > 0) {
			SPRITES_shift[NN]--;
			SPRITES_fire[NN] = 0;
			finish = 1;
		}
		if (SPRITES_shift[NN] % 10 == 0 && finish == 0) {
			SPRITES_shift[NN] = 0;
			return_value = FIND_WAY(NN);
			ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 999;

			if (return_value == 1) {
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 0;
				SPRITES_Y_in_array[NN]--;
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 999;
				SPRITES_shift[NN] = 26; // 28
			}
			if (return_value == 2) {
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 0;
				SPRITES_X_in_array[NN]++;
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 999;
				SPRITES_shift[NN] = 36; // 38
			}
			if (return_value == 3) {
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 0;
				SPRITES_Y_in_array[NN]++;
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 999;
				SPRITES_shift[NN] = 6; // 8
			}
			if (return_value == 4) {
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 0;
				SPRITES_X_in_array[NN]--;
				ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 999;
				SPRITES_shift[NN] = 16; // 18
			}
		}
	}

	if (SPRITES_able_to_fire[NN] == 1) {
		ROOM1[SPRITES_X_in_array[NN]][SPRITES_Y_in_array[NN]] = 999;
		SPRITES_fire[NN]++;
		if (SPRITES_fire[NN] == 4) {
			PLAY_SHOT_SOUNDS();
			if (vision == 0 && invincible == 0) player_health--;
			if (player_health <= 0) {
				player_health = 0;
				win_condition = -1;
			}
		}
		if (SPRITES_fire[NN] == 5) SPRITES_fire[NN] = 2;
	}
}

// функция отрисовки стен
function DRAW_WALLS(VV) {
	let i, l, pic_num = 0;

	lost_rays = 0;
	if (hell == 0) temp_pic.src = wall_textures1.src;
	if (hell == 1) temp_pic.src = wall_textures2.src;
	
	for (i = 0; i < NUMBER_OF_RAYS + 2; i += VV) {
		if (Points[i][0] == 0) break;
		if (Points[i][4] > 0 && Points[i][4] <= 10) pic_num = Points[i][4] - 1;
		if (Points[i][3] == 0 || Points[i][3] == 1 || Points[i][3] == STEP || Points[i][4] == 0) {
			lost_rays++;
			Points[i][5] = lost_rays;
			continue;
		}
		// Высота колонки пикселей обратнопропорциональна расстоянию до нее	
		l = (HHH + (VV - 1) * 100000) / Points[i][2];
		ctx.drawImage(temp_pic, pic_num * STEP + Points[i][3] * STEP / STEP, 0, STEP / STEP, STEP, i - 50 - lost_rays * VV, Math.trunc(SCREEN_HEIGHT / 2) - l / 2, VV, l);
		Points[i][5] = lost_rays;
	}
}

// функция отрисовки спрайтов
function DRAW_SPRITES(VV) {
	let i, j, l;

	if (hell == 0) temp_pic.src = sprite_sheet1.src;
	if (hell == 1) temp_pic.src = sprite_sheet2.src;

	for (i = 0; i < SPRITE_NUMBER; i++) if (SPRITES_X_in_array[i] == 0) break;
	for (; i >= 0; i--) {
		for (j = SPRITES_start_coordinate[i]; j < NUMBER_OF_RAYS + 2; j += VV) {
			if (j > 0 && PointsS[i][j - 1][2] == 0 && PointsS[i][j][2] == 0) break;
			if (PointsS[i][j][2] > 0) {

				// Высота колонки пикселей обратнопропорциональна расстоянию до нее
				l = (HHH + (VV - 1) * 100000) / SPRITES_distance_to_screen[i];
				if (SPRITES_sprite_class[i] == 1) {
					if (SPRITES_death[i] == 0) {
						if (SPRITES_fire[i] == 0) ctx.drawImage(temp_pic, STEP * Math.trunc((SPRITES_shift[i] % 10) / 2) + PointsS[i][j][2], 0, 1, STEP, j - 50 - Points[j][5] * VV, SCREEN_HEIGHT / 2 - l / 2, VV, l);
						if (SPRITES_fire[i] > 0) ctx.drawImage(temp_pic, STEP * (SPRITES_fire[i] - 1) + PointsS[i][j][2], STEP, 1, STEP, j - 50 - Points[j][5] * VV, SCREEN_HEIGHT / 2 - l / 2, VV, l);
					}
					if (SPRITES_death[i] > 0 && SPRITES_distance_to_screen[i] > 500) ctx.drawImage(temp_pic, STEP * SPRITES_death[i] + PointsS[i][j][2], 2 * STEP, 1, STEP, j - 50 - Points[j][5] * VV, SCREEN_HEIGHT / 2 - l / 2, VV, l);
				}
				if (hell == 0) {
					if (SPRITES_sprite_class[i] == 2 && SPRITES_distance_to_screen[i] > 500) ctx.drawImage(temp_pic, PointsS[i][j][2], STEP * 3, 1, STEP, j - 50 - Points[j][5] * VV, SCREEN_HEIGHT / 2 - l / 2, VV, l);
					if (SPRITES_sprite_class[i] == 3) ctx.drawImage(temp_pic, STEP + PointsS[i][j][2], STEP * 3, 1, STEP, j - 50 - Points[j][5] * VV, SCREEN_HEIGHT / 2 - l / 2, VV, l);
					if (SPRITES_sprite_class[i] == 4) ctx.drawImage(temp_pic, 2 * STEP + PointsS[i][j][2], STEP * 3, 1, STEP, j - 50 - Points[j][5] * VV, SCREEN_HEIGHT / 2 - l / 2, VV, l);
				}
				if (hell == 1) if (SPRITES_sprite_class[i] == 3 || SPRITES_sprite_class[i] == 4) ctx.drawImage(temp_pic, torch * STEP + PointsS[i][j][2], STEP * 3, 1, STEP, j - 50 - Points[j][5] * VV, SCREEN_HEIGHT / 2 - l / 2, VV, l);
			}
		}
	}
}

// рисуем карту
function DRAW_MAP() {
	let i, j, step_map, border;
	step_map = Math.trunc(STEP / divide);
	border = step_map * ARRAY_SIZE;

	ctx.clearRect(0, 0, canvas.width, canvas.height);

	ctx.strokeStyle = "#000000";
	ctx.lineWidth = 4;
	for (i = 0; i < ARRAY_SIZE; i++) {
		for (j = 0; j < ARRAY_SIZE; j++) {
			if (ROOM[j][i] != 0) {
				ctx.strokeRect(i * step_map, j * step_map, step_map, step_map);
				ctx.beginPath();			
				ctx.moveTo(i * step_map, j * step_map);
				ctx.lineTo((i + 1) * step_map, (j + 1) * step_map);
				ctx.stroke();
				ctx.beginPath();			
				ctx.moveTo((i + 1) * step_map, j * step_map);
				ctx.lineTo(i * step_map, (j + 1) * step_map);
				ctx.stroke();
			}
		}
	}

	// отметим границы поля зрения
	ctx.strokeStyle = "#ff0000";
	ctx.fillStyle = "#ff0000";
	ctx.lineWidth = 2;
	
	ctx.beginPath();			
	ctx.moveTo(Px / divide, Py / divide);
	ctx.lineTo(Points[0][0] / divide, Points[0][1] / divide);
	ctx.stroke();				
	ctx.beginPath();
	ctx.arc(Points[0][0] / divide, Points[0][1] / divide, 5, 0, (Math.PI * 2), true);
	ctx.fill();
	
	for (i = 0; i < NUMBER_OF_RAYS + 2; i++) if (Points[i][0] == 0 && Points[i][1] == 0) break;
	i--;
	
	ctx.beginPath();			
	ctx.moveTo(Px / divide, Py / divide);
	ctx.lineTo(Points[i][0] / divide, Points[i][1] / divide);
	ctx.stroke();				
	ctx.beginPath();
	ctx.arc(Points[i][0] / divide, Points[i][1] / divide, 5, 0, (Math.PI * 2), true);
	ctx.fill();
	
	// отметим положение игрока
	ctx.strokeStyle = "#ff0000";
	ctx.lineWidth = 2;
	ctx.beginPath();
	ctx.arc(Px / divide, Py / divide, 10, 0, (Math.PI * 2), true);
	ctx.fill();

	// отметим положение врага
	for (i = 0; i < SPRITE_NUMBER; i++) {
		if (SPRITES_sprite_class[i] == 1 && SPRITES_death[i] == 0) {
			ctx.fillStyle = "#0000ff";
			ctx.beginPath();
			ctx.arc(SPRITES_X_in_fact[i] / divide, SPRITES_Y_in_fact[i] / divide, 10, 0, (Math.PI * 2), true);
			ctx.fill();
		}
		if (SPRITES_sprite_class[i] >= 3) {
			ctx.fillStyle = "#000000";
			ctx.beginPath();
			ctx.arc(SPRITES_X_in_fact[i] / divide, SPRITES_Y_in_fact[i] / divide, 10, 0, (Math.PI * 2), true);
			ctx.fill();
		}
	}
}

// рисуем то, что видит игрок
function DRAW_VIEW() {
	let crossheir_x, crossheir_y, Panorama_scroll;
	
	ctx.fillStyle = CeilorBrush;
	if (hell == 0) ctx.fillRect(rect1_left, rect1_top, rect1_width, rect1_height);
	if (hell == 1) {
		
		// рисуем панормау ада
		Panorama_scroll = 6280 - Math.trunc(Alpha * 1000);
		ctx.drawImage(hell_back, 0, 0, SCREEN_WIDTH, Math.trunc(SCREEN_HEIGHT / 2), 0, 0, SCREEN_WIDTH, Math.trunc(SCREEN_HEIGHT / 2));
		if (Panorama_scroll > Math.trunc(SCREEN_WIDTH / 2) && Panorama_scroll < 6280 - Math.trunc(SCREEN_WIDTH / 2)) ctx.drawImage(hell_back, (Panorama_scroll - Math.trunc(SCREEN_WIDTH / 2)) / 2, 0, Math.trunc(SCREEN_WIDTH / 2), Math.trunc(SCREEN_HEIGHT / 4), 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
		if (Panorama_scroll == 0) {
			ctx.drawImage(hell_back, (6280 - Math.trunc(SCREEN_WIDTH / 2)) / 2, 0, SCREEN_WIDTH / 4, Math.trunc(SCREEN_HEIGHT / 4), 0, 0, Math.trunc(SCREEN_WIDTH / 2), SCREEN_HEIGHT);
			ctx.drawImage(hell_back, 0, 0, SCREEN_WIDTH / 4, Math.trunc(SCREEN_HEIGHT / 4), Math.trunc(SCREEN_WIDTH / 2), 0, Math.trunc(SCREEN_WIDTH / 2), SCREEN_HEIGHT);
		}
		if (Panorama_scroll > 0 && Panorama_scroll <= Math.trunc(SCREEN_WIDTH / 2)) {
			ctx.drawImage(hell_back, (6280 - Math.trunc(SCREEN_WIDTH / 2) + Panorama_scroll) / 2, 0, (Math.trunc(SCREEN_WIDTH / 2) - Panorama_scroll) / 2, Math.trunc(SCREEN_HEIGHT / 4), 0, 0, Math.trunc(SCREEN_WIDTH / 2) - Panorama_scroll, SCREEN_HEIGHT);
			ctx.drawImage(hell_back, 0, 0, (Panorama_scroll + Math.trunc(SCREEN_WIDTH / 2)) / 2, Math.trunc(SCREEN_HEIGHT / 4), Math.trunc(SCREEN_WIDTH / 2) - Panorama_scroll, 0, Panorama_scroll + Math.trunc(SCREEN_WIDTH / 2), SCREEN_HEIGHT);
		}
		if (Panorama_scroll >= 6280 - Math.trunc(SCREEN_WIDTH / 2)) {
			ctx.drawImage(hell_back, (Panorama_scroll - Math.trunc(SCREEN_WIDTH / 2)) / 2, 0, (Math.trunc(SCREEN_WIDTH / 2) + 6280 - Panorama_scroll) / 2, Math.trunc(SCREEN_HEIGHT / 4), 0, 0, Math.trunc(SCREEN_WIDTH / 2) + 6280 - Panorama_scroll, SCREEN_HEIGHT);
			ctx.drawImage(hell_back, 0, 0, (Math.trunc(SCREEN_WIDTH / 2) - (6280 - Panorama_scroll)) / 2, Math.trunc(SCREEN_HEIGHT / 4), Math.trunc(SCREEN_WIDTH / 2) + 6280 - Panorama_scroll, 0, Math.trunc(SCREEN_WIDTH / 2) - (6280 - Panorama_scroll), SCREEN_HEIGHT);
		}
	}
	
	ctx.fillStyle = FloorBrush;
	if (hell == 0) ctx.fillRect(rect2_left, rect2_top, rect2_width, rect2_height);
	ctx.fillStyle = FloorBrush1;
	if (hell == 1) ctx.fillRect(rect2_left, rect2_top, rect2_width, rect2_height);
			
	// накладываем текстуры, спрайты, устанавливаем громкость музыки
	if (vision == 0) {
		DRAW_WALLS(1);
		DRAW_SPRITES(1);
	}
	if (vision > 0 && vision < 50) {
		if (hell == 0) sound01.volume = 1 - vision / 50;
		if (hell == 1) sound02.volume = 1 - vision / 50;
		DRAW_WALLS(1 + Math.trunc(vision / 3));
		DRAW_SPRITES(1 + Math.trunc(vision / 3));
	}
	if (vision >= 50 && vision < 100) {
		if (hell == 0) sound01.volume = (vision - 50) / 50;
		if (hell == 1) sound02.volume = (vision - 50) / 50;
		DRAW_WALLS(1 + Math.trunc((100 - vision) / 3));
		DRAW_SPRITES(1 + Math.trunc((100 - vision) / 3));
	}
	
	// рисуем прицел
	crossheir_x = SCREEN_WIDTH / 2;
	crossheir_y = SCREEN_HEIGHT / 2;
	ctx.strokeStyle = "#ffffff";
	ctx.lineWidth = 2;
	ctx.beginPath();			
	ctx.moveTo(crossheir_x - 20, crossheir_y);
	ctx.lineTo(crossheir_x + 20, crossheir_y);
	ctx.stroke();
	ctx.beginPath();			
	ctx.moveTo(crossheir_x, crossheir_y - 20);
	ctx.lineTo(crossheir_x, crossheir_y + 20);
	ctx.stroke();
	
	// рисуем ствол автомата
	if (fire == 0 || fire == 2 || reload != 0 || vision != 0) ctx.drawImage(automat, 0, 0, AUTOMAT_WIDTH / 2, AUTOMAT_HEIGHT / 2, SCREEN_WIDTH / 2 + 70 - AUTOMAT_WIDTH / 4, SCREEN_HEIGHT - 200 - AUTOMAT_HEIGHT / 2 + 1, AUTOMAT_WIDTH / 2, AUTOMAT_HEIGHT / 2);
	if (fire == 1 && reload == 0 && vision == 0) ctx.drawImage(automat, 0, AUTOMAT_HEIGHT / 2, AUTOMAT_WIDTH / 2, AUTOMAT_HEIGHT / 2, SCREEN_WIDTH / 2 + 70 - AUTOMAT_WIDTH / 4, SCREEN_HEIGHT - 200 - AUTOMAT_HEIGHT / 2 + 1, AUTOMAT_WIDTH / 2, AUTOMAT_HEIGHT / 2);
	
	// рисуем нижнюю панель
	ctx.drawImage(panel, 0, 0, SCREEN_WIDTH, 210, 0, SCREEN_HEIGHT - 210, SCREEN_WIDTH, 210);
	ctx.drawImage(face, 0, 0, 320, 210, 640, SCREEN_HEIGHT - 210, 320, 210);
	ctx.drawImage(weapon, 0, 0, 320, 120, 960, SCREEN_HEIGHT - 150, 320, 120);
	
	// если идет перезарядка магазина
	ctx.font = '50px Tahoma';
	ctx.fillStyle = "#ffffff";
	if (reload > 0) {
		Reload_in_process_left = SCREEN_WIDTH / 2 - 200;
		Reload_in_process_top = SCREEN_HEIGHT - 290;
		Reload_in_process_width = 5 * (reload - 1);
		Reload_in_process_height = 30;
		ctx.fillText(Reload_string, SCREEN_WIDTH / 2 - 280, SCREEN_HEIGHT - 360);
		ctx.fillStyle = YellowBrush;
		ctx.fillRect(Reload_big_left, Reload_big_top, Reload_big_width, Reload_big_height);
		ctx.fillStyle = RedBrush;
		ctx.fillRect(Reload_small_left, Reload_small_top, Reload_small_width, Reload_small_height);
		ctx.fillStyle = GreenBrush;
		ctx.fillRect(Reload_in_process_left, Reload_in_process_top, Reload_in_process_width, Reload_in_process_height);
	}
	
	// пишем на нижней панели текстовую информацию 
	ctx.font = '46px Tahoma';
	ctx.fillStyle = "#ffffff";
	ctx.fillText(Stats1, 40, SCREEN_HEIGHT - 225 + 70);
	ctx.fillText(Stats1_1, 90, SCREEN_HEIGHT - 185 + 70);
	ctx.fillText(Stats2, 320 + 100, SCREEN_HEIGHT - 225 + 70);
	ctx.fillText(Stats2_1, 320 + 60, SCREEN_HEIGHT - 185 + 70);
	ctx.fillText(Stats4, 970, SCREEN_HEIGHT - 225 + 70);
	ctx.fillText(Stats5, 1280 + 40, SCREEN_HEIGHT - 225 + 70);
	ctx.fillText(Stats5_1, 1280 + 60, SCREEN_HEIGHT - 185 + 70);

	// режим графики
	if (hell != 1) ctx.fillText(Mode1, 20, 60);	
	if (hell == 1) ctx.fillText(Mode2, 20, 60);	
	
	// режим неуязвимости
	if (invincible == 1) ctx.fillText(Invincible_string, SCREEN_WIDTH / 2 + 140, 60);
	
	// победная надпись
	if (win_condition == 1) {
		ctx.fillStyle = "#00ff00";
		ctx.fillText(Win_condition1.slice(0, Math.trunc(win_text1 / 2)), SCREEN_WIDTH / 2 - 380, SCREEN_HEIGHT / 2 - 50);
		ctx.fillText(Win_condition3.slice(0, Math.trunc(win_text2 / 2)), SCREEN_WIDTH / 2 - 450, SCREEN_HEIGHT / 2 + 50);
	}
	
	// надпись поражения
	if (win_condition == -1) {
		ctx.fillStyle = "#ff0000";
		ctx.fillText(Win_condition2, SCREEN_WIDTH / 2 - 380, SCREEN_HEIGHT / 2 - 50);
		ctx.fillText(Win_condition3, SCREEN_WIDTH / 2 - 470, SCREEN_HEIGHT / 2 + 50);
	}
	
	// количество врагов
	ctx.font = '80px Tahoma';
	ctx.fillStyle = "#ffffff";
	CONVERT_NUMBER(sprites_alive);
	if (sprites_alive > 9) ctx.fillText(c, 120, SCREEN_HEIGHT - 35);
	ctx.fillText(d, 160, SCREEN_HEIGHT - 35);
	
	// здоровье игрока
	CONVERT_NUMBER(player_health);
	if (player_health == 100) ctx.fillText(b, 320 + 80, SCREEN_HEIGHT - 35);
	if (player_health >= 10) ctx.fillText(c, 320 + 120, SCREEN_HEIGHT - 35);
	ctx.fillText(d, 320 + 160, SCREEN_HEIGHT - 35);
	ctx.fillText(Stats3, 320 + 200, SCREEN_HEIGHT - 35);
	
	// количество патронов
	CONVERT_NUMBER(ammo);
	if (ammo >= 10) ctx.fillText(c, 1280 + 120, SCREEN_HEIGHT - 35);//TextOut(hdcMem, 1280 + 120, SCREEN_HEIGHT - 135, (LPCWSTR)c, 1);
	ctx.fillText(d, 1280 + 160, SCREEN_HEIGHT - 35);//TextOut(hdcMem, 1280 + 160, SCREEN_HEIGHT - 135, (LPCWSTR)d, 1);	
}

// Функция отрисовки холста
function DRAW_CANVAS() {
	let i, l, count, pic_num, pic_raw, finish;
	
	if (start == 0) {
		LOAD_PICTURES();
		SET_ARRAYS();
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		ctx.fillStyle = "#000000";
		ctx.font = '46px Tahoma';
		ctx.fillText(Text1_r, 600, 150);
		ctx.font = '34px Tahoma';
		ctx.fillText(Text2_r, 300, 200);
		ctx.font = '26px Tahoma';
		ctx.fillText(Text3_r, 300, 250);
		ctx.fillText(Text4_r, 300, 280);
		ctx.fillText(Text5_r, 300, 310);
		ctx.fillText(Text6_r, 300, 340);
		ctx.fillText(Text7_r, 300, 370);
		ctx.fillText(Text8_r, 300, 400);
		ctx.fillText(Text9_r, 300, 430);
		
		ctx.font = '46px Tahoma';
		ctx.fillText(Text1_e, 450, 550);
		ctx.font = '34px Tahoma';
		ctx.fillText(Text2_e, 470, 600);
		ctx.font = '26px Tahoma';
		ctx.fillText(Text3_e, 300, 650);
		ctx.fillText(Text4_e, 300, 680);
		ctx.fillText(Text5_e, 300, 710);
		ctx.fillText(Text6_e, 300, 740);
		ctx.fillText(Text7_e, 300, 770);
		ctx.fillText(Text8_e, 300, 800);
		ctx.fillText(Text9_e, 300, 830);
	}
	
	if (start == 1) {
		ctx.clearRect(0, 0, canvas.width, canvas.height);
		if (stage_start == 0) {
			SET_SPRITES();
			for (i = 0; i < ARRAY_SIZE; i++) for (j = 0; j < ARRAY_SIZE; j++) if (ROOM[i][j] != 0) ROOM1[j][i] = 999;
			for (i = 0; i < SPRITE_NUMBER; i++) {
				if (SPRITES_sprite_class[i] != 2) ROOM1[SPRITES_X_in_array[i]][SPRITES_Y_in_array[i]] = 999;
			}
			sprites_alive = ENEMY_NUMBER;
			ammo = MAX_AMMO;
			stage_start = 1;
		}
		if (stage_start == 1) {
			
			if (hell == 0) {
				sound02.pause();
				sound01.play();
			}
			if (hell == 1) {
				sound01.pause();
				sound02.play();
			}
			
			// бросание лучей для отрисовки стен осуществляет функция RAYCAST_WALLS
			RAYCAST_WALLS();

			// отсортируем спрайты по дальности, начиная от самого близкого
			SORT_SPRITES_BY_DISTANCE();

			// обработку спрайтов врагов осуществляет функция RAYCAST_SPRITES
			for (i = 0; i < SPRITE_NUMBER; i++) {
				if (SPRITES_X_in_array[i] == 0) break;
				RAYCAST_SPRITES(i);
			}
			
			// в режиме "карты" рисуем карту
			if (map_mode == 1) DRAW_MAP();

			// в режиме "наблюдателя" рисуем вид от первого лица
			if (map_mode == 0) DRAW_VIEW();
		}
	}
}

// Обработчик нажатия левой кнопки мыши	
canvas.addEventListener('click', function(event) {
	if (start == 0) start = 1;
})

// Обработчик нажатия клавиши
document.addEventListener('keydown', (event) => {
	let finish;	
	if (start == 1) {
		Up = 0;
		Down = 0;
		Right = 0;
		Left = 0;
		if (win_condition != -1) {
			if (event.key === 'ArrowUp') button_up_pressed = 1;
			if (event.key === 'ArrowDown') button_down_pressed = 1;
			if (event.key === 'ArrowRight') button_right_pressed = 1;
			if (event.key === 'ArrowLeft') button_left_pressed = 1;
			if (event.key === 'd') button_right_shift_pressed = 1;
			if (event.key === 'a') button_left_shift_pressed = 1;
			if (event.key === 'm') {
				finish = 0;
				if (map_mode == 0) {
					map_mode = 1;
					finish = 1;
				}
				if (map_mode == 1 && finish == 0) {
					map_mode = 0;
				}
			}
			if (event.key === 'r') {
				if (stage == 1 && reload == 0) reload = 1;
			}
			if (event.key === ' ') {
				if (fire == 0 && reload == 0) fire = 1;
			}
			if (event.key === 'Shift') {
				// режим непобедимости
				finish = 0;
				if (stage == 1 && invincible == 0) {
					invincible = 1;
					finish = 1;
				}
				if (stage == 1 && invincible == 1 && finish == 0) {
					invincible = 0;
				}
			}
			if (event.key === 'Control') {
				finish = 0;
				if (vision == 0 && win_condition == 0) {
					vision = 1;
					finish = 1;
				}
				if (vision == 1 && win_condition == 0 && finish == 0) {
					vision = 0;
				}
			}
		}
	}	
	if (start == 0) start = 1;
	if (event.key === 'Escape') {
		start = 0;
		sound01.pause();
		sound02.pause();
		sound01.currentTime = 0;
		sound02.currentTime = 0;
	}
});

// Обработчик отпускания клавиши
document.addEventListener('keyup', (event) => {
	if (win_condition != -1) {
		if (event.key === 'ArrowUp') button_up_pressed = 0;
		if (event.key === 'ArrowDown') button_down_pressed = 0;
		if (event.key === 'ArrowRight') {
			button_right_pressed = 0;
			button_pressed_duration = 0;
		}
		if (event.key === 'ArrowLeft') {
			button_left_pressed = 0;
			button_pressed_duration = 0;
		}
		if (event.key === 'd') button_right_shift_pressed = 0;
		if (event.key === 'a') button_left_shift_pressed = 0;
		if (event.key === ' ') {
			fire = 0;
			sound03.pause();
			sound03.currentTime = 0;
		}
	}
});

shot1.addEventListener('ended', () => { ReadyToPlay[0] = 0; });
shot2.addEventListener('ended', () => { ReadyToPlay[1] = 0; });
shot3.addEventListener('ended', () => { ReadyToPlay[2] = 0; });
shot4.addEventListener('ended', () => { ReadyToPlay[3] = 0; });
shot5.addEventListener('ended', () => { ReadyToPlay[4] = 0; });
shot6.addEventListener('ended', () => { ReadyToPlay[5] = 0; });
shot7.addEventListener('ended', () => { ReadyToPlay[6] = 0; });
shot8.addEventListener('ended', () => { ReadyToPlay[7] = 0; });
shot9.addEventListener('ended', () => { ReadyToPlay[8] = 0; });
shot10.addEventListener('ended', () => { ReadyToPlay[9] = 0; });

shot_h1.addEventListener('ended', () => { ReadyToPlay[0] = 0; });
shot_h2.addEventListener('ended', () => { ReadyToPlay[1] = 0; });
shot_h3.addEventListener('ended', () => { ReadyToPlay[2] = 0; });
shot_h4.addEventListener('ended', () => { ReadyToPlay[3] = 0; });
shot_h5.addEventListener('ended', () => { ReadyToPlay[4] = 0; });
shot_h6.addEventListener('ended', () => { ReadyToPlay[5] = 0; });
shot_h7.addEventListener('ended', () => { ReadyToPlay[6] = 0; });
shot_h8.addEventListener('ended', () => { ReadyToPlay[7] = 0; });
shot_h9.addEventListener('ended', () => { ReadyToPlay[8] = 0; });
shot_h10.addEventListener('ended', () => { ReadyToPlay[9] = 0; });

function TIMER_TICK() {	
	if (stage == 1) {
		if (hell == 1) {
			torch++;
			if (torch == 4) torch = 0;
		}
		if (sprites_alive <= 25 && doors_opened == 0) {
			for (i = 0; i < ARRAY_SIZE; i++) {
				for (j = 0; j < ARRAY_SIZE; j++) {
					if (ROOM[i][j] == 2 && i != 0 && j != 0 && i != ARRAY_SIZE - 1 && j != ARRAY_SIZE - 1) {
						ROOM[i][j] = 0;
						ROOM1[j][i] = 0;
					}
				}
			}
			doors_opened = 1;
		}
		if (vision > 0 && win_condition == 0) {
			vision += 2;

			if (vision >= 50) {
				if (hell == 0 && mode_changed == 0) {
					hell = 1;
					mode_changed = 1;
				}
				if (hell == 1 && mode_changed == 0) {
					hell = 0;
					mode_changed = 1;
				}
			}
			if (vision >= 100) {
				vision = 0;
				mode_changed = 0;
			}
		}
		if (button_up_pressed == 1 && win_condition != -1) {
			if (ROOM1[Math.trunc((Px + MOVE_SPEED * Math.cos(Alpha)) / STEP)][Math.trunc((Py - MOVE_SPEED * Math.sin(Alpha)) / STEP)] != 999) {
				Px = Px + Math.trunc(MOVE_SPEED * Math.cos(Alpha));
				Py = Py - Math.trunc(MOVE_SPEED * Math.sin(Alpha));
			}
		}
		if (button_down_pressed == 1 && win_condition != -1) {
			if (ROOM1[Math.trunc((Px - MOVE_SPEED * Math.cos(Alpha)) / STEP)][Math.trunc((Py + MOVE_SPEED * Math.sin(Alpha)) / STEP)] != 999) {
				Px = Px - Math.trunc(MOVE_SPEED * Math.cos(Alpha));
				Py = Py + Math.trunc(MOVE_SPEED * Math.sin(Alpha));
			}
		}
		if (button_right_pressed == 1 && win_condition != -1) {
			Alpha -= 0.01 + 0.01 * button_pressed_duration;
			button_pressed_duration++;
			if (Alpha < 0) Alpha = 2 * Pi + Alpha;
		}
		if (button_left_pressed == 1 && win_condition != -1) {
			Alpha += 0.01 + 0.01 * button_pressed_duration;
			button_pressed_duration++;
			if (Alpha > 2 * Pi) Alpha = Alpha - 2 * Pi;
		}
		if (button_left_shift_pressed == 1 && win_condition != -1) {
			if (ROOM[Math.trunc((Py - MOVE_SPEED * Math.sin(Alpha + Pi / 2)) / STEP)][Math.trunc((Px + MOVE_SPEED * Math.cos(Alpha + Pi / 2)) / STEP)] == 0) {
				Px = Px + Math.trunc(MOVE_SPEED * Math.cos(Alpha + Pi / 2));
				Py = Py - Math.trunc(MOVE_SPEED * Math.sin(Alpha + Pi / 2));
			}
		}
		if (button_right_shift_pressed == 1 && win_condition != -1) {
			if (ROOM[Math.trunc((Py - MOVE_SPEED * Math.sin(Alpha - Pi / 2)) / STEP)][Math.trunc((Px + MOVE_SPEED * Math.cos(Alpha - Pi / 2)) / STEP)] == 0) {
				Px = Px + Math.trunc(MOVE_SPEED * Math.cos(Alpha - Pi / 2));
				Py = Py - Math.trunc(MOVE_SPEED * Math.sin(Alpha - Pi / 2));
			}
		}
		if (fire > 0 && reload == 0 && vision == 0 && win_condition != -1) {
			sound03.play();
			ammo--;
			if (ammo == 0) {
				fire = 0;
				reload = 1;
				sound03.pause();
				sound03.currentTime = 0;
			}
			for (i = 0; i < SPRITE_NUMBER; i++) if (SPRITES_sprite_class[i] == 1 && SPRITES_death[i] == 0) if (LINE_OF_FIRE_PLAYER_ENEMY(i) == 1) break;
			finish = 0;
			if (fire == 1) {
				fire++;
				finish = 1;
			}
			if (fire == 2 && finish == 0) {
				fire = 1;
			}
		}
		if (reload > 0 && win_condition != -1) {
			reload += 2;
			if (reload >= 81) {
				reload = 0;
				ammo = MAX_AMMO;
			}
		}
		for (i = 0; i < SPRITE_NUMBER; i++) {
			if (SPRITES_sprite_class[i] == 1 && SPRITES_death[i] == 0) ENEMY_MOVEMENT(i);
			if (SPRITES_sprite_class[i] == 1 && SPRITES_death[i] > 0 && SPRITES_death[i] <= 2) {
				SPRITES_death[i]++;
				if (SPRITES_death[i] == 3) {
					sprites_alive--;
					if (sprites_alive == 0) win_condition = 1;
					ROOM1[SPRITES_X_in_array[i]][SPRITES_Y_in_array[i]] = 0;
				}
			}
		}
		if (win_condition == 1) {
			if (Win_condition1.length > Math.trunc(win_text1 / 2)) win_text1++;
			if (Win_condition1.length <= Math.trunc(win_text1 / 2) && Win_condition3.length > Math.trunc(win_text2 / 2)) win_text2++;
		}
		
		DRAW_CANVAS();
	}
}
	
function CONTROL_FPS() {
	SystemTime = new Date().getTime();
	if (vision != 0 || SystemTime >= PreviousSystemTime + 70) {
		PreviousSystemTime = SystemTime;
		// Вызываем функцию таймера 
		TIMER_TICK();
	}
}

// Вызываем функцию контроля FPS и зацикливаем ее с интервалом 10 мс
setInterval(() => CONTROL_FPS(), 10);