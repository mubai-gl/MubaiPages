---
title: chapter05
editUrl: false
---

# 第五章　像素美术制作：线条绘制

*Making Pixel Art: Doing Lines*\
Daniel Silber｜《Pixel Art for Game Developers》｜原书第 23—42 页

把镜子和剃刀收起来吧，那玩意儿会毁掉你的脑子。像素绘画有一些特有的难点，不过只要知道该注意什么，就很容易克服。当你手头只有一个个小方格时，要画出曲线和斜线确实有些挑战。

现在我要分享一个 GraphicsGale 中特别实用的操作，今后你会发现它非常方便。使用画笔工具时，可以把鼠标右键当作吸管工具（Eyedropper Tool）使用。也就是说，按下鼠标右键，就能拾取指针下方的颜色，并将它设为当前选中的颜色。用久了你就会发现，这功能实在太棒了。

## 5.1 直线（Straight Lines）

也许你在纸上画不出一条笔直的线，但在像素美术中，画直线可容易了！单击工具窗口中的 Connect Line（连接线）按钮，或者按相应的快捷键，切换到直线工具。这本来就不难，而且你还可以按住 Shift 键，将线条锁定在水平或垂直方向（图 5.1）。

![图 5.1](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_01.png)

*图 5.1　按住 Shift 键，将线条锁定在水平或垂直方向。*

## 5.2 斜线（Diagonal Lines）

斜线需要多花一点心思，不过有一些值得遵循的最佳实践。

尽可能使用长度相等的像素线段（图 5.2 和图 5.3）：

![图 5.2](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_02.png)

*图 5.2　统一的阶梯排列能够提高线条质量。*
![图 5.3](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_03.png)

*图 5.3　避免不规则的阶梯排列。*

如果无法让每段长度相等，就交替使用两种线段长度。这样的情况时不时就会遇到，因为你可能需要画出某个角度，而等长的线段无法充分表现这个角度（图 5.4）。

![图 5.4](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_04.png)

*图 5.4　有时需要交替使用不同的阶梯长度。*

## 5.3 曲线（Curved Lines）

不瞒你说，曲线真的很让人头疼。只用直角去营造曲线的感觉，简直有点疯狂。不过，只要遵循一些准则，我们还是可以让曲线看起来像那么回事。

### 5.3.1 避免孤立像素（Avoid the Lone Wolf）

当某个像素突兀地冒出来时，就会破坏曲线的视觉效果，使线条变得难看。避免这种孤立的像素（图 5.5）。

![图 5.5](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_05.png)

*图 5.5　避免突兀的孤立像素。*

### 5.3.2 让每一段线条逐渐变长或变短

这样做非常有助于表现线条的弯曲感。有些形状可能无法完全做到这一点，但仍然值得努力（图 5.6 和图 5.7）。

![图 5.6](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_06.png)

*图 5.6　曲线并不好画。*
![图 5.7](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_07.png)

*图 5.7　细微的调整也会影响线条质量。*

### 5.3.3 谨慎使用圆形工具（Beware the Circle Tool）

许多软件都提供某种曲线工具或圆形工具，或者两者都有。我建议谨慎使用它们。尽管这些工具确实能帮上忙，但在多数情况下，你仍需要回过头来调整线条，让它们符合我们刚才讨论的准则。从图 5.8 可以看出，圆形工具画出的形状虽然是圆的，但线条质量未必出色。

![图 5.8](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_08.png)

*图 5.8　多数软件中的圆形工具，画出的线条质量都比较一般。*

### 5.3.4 爱上剪切与粘贴功能

（当然，这只是一种比喻。）与圆形工具不同，剪切和粘贴自己的作品（通常还会配合旋转或镜像翻转），既能符合你自己的严格标准，又能让你的投入发挥最大价值。通过剪切和粘贴，你只需付出一次劳动，就可以反复享受成果。

## 5.4 线条粗细（Line Width）

如果你还没有注意到，前面所有截图中的线条都只有 1 个像素宽。通常，这样的线条在视觉上更理想。在这里，粗一点可没什么优势，不管男士们或女士们怎么说（图 5.9）。

![图 5.9](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_09.png)

*图 5.9　通常最好使用 1 像素宽的线条。*

不过，线条必须只有 1 像素宽并不是一条硬性规定，更像是在多数情况下值得遵循的准则。说到底，它也算是一条挺“软”的规则。

## 5.5 抗锯齿（Anti-aliasing）

所谓抗锯齿，就是使用额外的像素来柔化线条边缘的棱角，从而让边缘看起来更加清晰。许多软件会通过内置滤镜自动完成这一过程（这也是文字处理软件中的文字看起来十分清晰的原因）。

具体做法其实很简单。在线条颜色与背景颜色之间调出一种过渡色，然后用它柔化线条的部分或全部阶梯状边缘。

为了进一步提高清晰度，你也可以选用第二种颜色，让它介于中间色与背景色之间，并将这种颜色铺在长度超过一个像素的区域上。

不过一定要注意，不要过度使用抗锯齿，否则图像会显得模糊。少量抗锯齿就能发挥很大的作用，而且一不留神就容易用过头。一个非常有效的办法是偶尔缩小画布，看看图像从较远处看是什么效果。

![图 5.10](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/5_10.png)

*图 5.10　右侧展示了抗锯齿处理后的效果。*

图 5.10 展示了在线条上添加少量抗锯齿像素，如何明显改善线条的清晰度。左图是最初用两种颜色绘制的骷髅头。只需在黑色与其他颜色之间加入少量过渡色，线条就显得自然、流畅了许多。

总之，在绘制线条时，有不少准则能帮助你取得理想的效果：避免突兀的孤立像素，谨慎使用圆形工具，注意线条粗细，熟练掌握剪切与粘贴功能。需要时使用抗锯齿（但不要过度使用），绘制曲线时尽量让线段长度逐渐变化。做到这些，你就没什么问题了。

## 练习 5.1：绘制精灵图线稿（Creating a Line Drawing Sprite）

![图 E5.1](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_01.png)

*图 E5.1　本章将要绘制的线稿。*
![图 E5.2](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_02.png)

*图 E5.2　后续章节中，我们将加入光照、阴影和色彩。*

我们该开始动手做点东西了，所以接下来要制作一个角色。具体来说，就是图 E5.1 中的角色。稍后我们会给这家伙上色，让他看起来更精致，最终达到图 E5.2 的效果。不过，这要经过几个练习才能完成。现阶段，我们只专注于用线条绘制这张精灵图。

如果你刚接触游戏开发中的美术工作，可能会有些担心。不过不用紧张，因为我们会分阶段完成它。现在只需要专注于画出精灵图的轮廓，并运用前面讲过的线条绘制技巧。

### 步骤 0：下载并安装 GraphicsGale 或其他像素美术软件

前面已经讲过这部分。如果你是从头到尾顺序阅读本书的，现在应该已经准备妥当。不过，如果你错过了那部分，请访问下面的网页下载软件：

[http://www.humanbalance.net/gale/us/download.html](http://www.humanbalance.net/gale/us/download.html)

### 步骤 1：新建项目

选择 File（文件）→ New...（新建），或者按 Ctrl+N 新建文件（图 E5.3）。

![图 E5.3](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_03.png)

*图 E5.3　新建文件。*

此时会弹出一个对话框，其中有若干设置选项。我们希望画布宽 32 像素、高 64 像素，并使用 4 位色（4-bit color），如图 E5.4 所示。

![图 E5.4](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_04.png)

*图 E5.4　为这张精灵图选择 4 位色。*

选择 4 位色后，我们将得到一个仅有八种颜色的调色板。这有助于控制文件大小，同时限制我们的选择，避免面对太多颜色而无从下手。现在，你应该能看到一块类似图 E5.5 的竖向画布。

> 译注：原书称 4 位色只有八种颜色，此处有误。4 位索引色最多可表示 2⁴ = 16 种颜色，截图中也选择了 4bit（16color）。正文保留作者原有说法。

![图 E5.5](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_05.png)

*图 E5.5*

使用放大镜图标（或者在 Preferences 首选项菜单中设置缩放快捷键），放大或缩小画布，使白色矩形占据屏幕的大部分区域，如图 E5.6 所示。

![图 E5.6](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_06.png)

*图 E5.6　放大画布，以便看清自己正在做什么。*

### 步骤 2：绘制头部和面部

在正式深入之前，先给你一个小建议：学习技巧时，不要担心完成速度。速度源于你对该做什么有清晰的认识，而这种认识只能随着时间积累。既然我们现在只学习核心概念，不妨放慢一点，好好享受这个过程！

使用圆形工具在画布上画一个类似图 E5.7 的大圆，作为角色的头部。你可能需要调整圆形的下半部分，使它显得更圆润，就像我在图 E5.8 至 E5.10 中做的那样。不过不用过于在意上半部分，头顶可以暂时保持原样，因为之后头发会覆盖那里。

![图 E5.7](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_07.png)

*图 E5.7　使用圆形工具画一个圆。*
![图 E5.8](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_08.png)

*图 E5.8　根据需要调整。*
![图 E5.9](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_09.png)

*图 E5.9*
![图 E5.10](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_10.png)

*图 E5.10*

眼睛大致位于圆形顶部和底部之间的中间位置（图 E5.11），每只眼睛只用几个像素就能表现出来，如图 E5.12 所示。

![图 E5.11](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_11.png)

*图 E5.11　眼睛位于头部高度的中间位置。*
![图 E5.12](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_12.png)

*图 E5.12　尚未绘制其他五官的眼睛。*

请记住，我们现在画的是直视前方的角色。如果要画出角色抬头或低头的样子，眼睛在整张脸上的相对位置就会发生变化，如图 E5.13 所示。可以看出，角色抬头时，眼睛所在的水平线会上移；低头时，眼睛则位于头部圆形中较低的位置。

![图 E5.13](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_13.png)

*图 E5.13　角色抬头或低头时，眼睛的位置会发生变化。*

如图 E5.14 所示，鼻子大致位于眼睛与下巴底部之间的中间位置。嘴巴大致位于鼻子与下巴之间的中间位置，如图 E5.15 所示。记住，这些只是参考准则，具体位置可能因角色的不同或头部姿态的变化而有所调整。接着，在眼睛上方几个像素处添加眉毛，如图 E5.16 所示。可以看到，这张精灵图已经开始有模有样了，虽然眼下看着有点像拉密（Rummikub）里的百搭牌。

![图 E5.14](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_14.png)

*图 E5.14　鼻底大致位于眼睛与下巴之间的中间位置。（原图注误写为头部与下巴之间。）*
![图 E5.15](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_15.png)

*图 E5.15　嘴巴大致位于鼻底与下巴之间的中间位置。*
![图 E5.16](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_16.png)

*图 E5.16　添加眉毛。*

我不打算现在就添加头发、细化面部，而是想先画出整个角色的大致形体。画完身体的其余部分之后，我们可能会发现头部太大、太小，或者与整体不协调。所以，在完成整个角色的布局之前，最好不要在细节上花太多时间。

### 步骤 3：绘制身体

首先，用一个简单的方形画出躯干，如图 E5.17 所示。如果我们愿意，之后还可以重新调整，不过很可能没有这个必要。像素绘画应该保持简单。有时候我也会搞砸，把事情弄得过于复杂。不过总体来说，最好遵守 KISS 原则——Keep it simple, stupid！（保持简单，别把事情复杂化！）

![图 E5.17](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_17.png)

*图 E5.17　角色的躯干是一个矩形。*

接下来画出一条腿和一只脚，如图 E5.18 至 E5.20 所示。再次注意，我们真的不必做得多复杂。这正是像素美术的一大优点：简单的绘画就能表现出很多东西。后面我们会通过纹理和阴影增加细节，但我还是要再强调一次，保持简洁非常有用。

![图 E5.18](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_18.png)

*图 E5.18*
![图 E5.19](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_19.png)

*图 E5.19*
![图 E5.20](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_20.png)

*图 E5.20*

现在我们可以踏上偷懒之旅了。与其再画一次腿，不如复制已经画好的腿，再将它翻转，这样就省去了重复绘制的功夫。

![图 E5.21](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_21.png)

*图 E5.21　使用选框工具选中腿部。*
![图 E5.22](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_22.png)

*图 E5.22　复制腿部。*

你还是新手，所以我会带你在 GraphicsGale 中完成这个过程。首先，使用矩形选框工具选中腿部，如图 E5.21 所示。然后在 Edit（编辑）下拉菜单中选择 Duplicate Image(s)（复制图像），如图 E5.22 所示。新复制的部分很可能正好叠在原来的图像上，因此在移动之前，你也许看不出它已经被复制了。将多出来的腿拖到大致正确的位置，如图 E5.23 所示，然后在 Image（图像）下拉菜单中选择 Flip Horizontal（水平翻转），如图 E5.24 所示。结果应该与图 E5.25 差不多。

![图 E5.23](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_23.png)

*图 E5.23*
![图 E5.24](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_24.png)

*图 E5.24　水平翻转腿部。*
![图 E5.25](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_25.png)

*图 E5.25　放置腿部。*
![图 E5.26](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_26.png)

*图 E5.26　根据需要进行调整。*

在这个例子中，这种操作并没有为我们省下太多功夫，但如果面对更复杂的图像，节省的时间就会多得多。因此，熟悉这个流程很有好处。作为游戏美术师，你应当始终留意那些能够提高工作效率的工具和技巧。你在某个具体环节花费的时间越少，就能留出越多时间用于打磨细节或提升整体质量。

你会看到，我在图 E5.26 中也稍微调整了一下裆部，使画面更加完整。不过，你的裆部需不需要调整，就由你自己判断了。

接下来，我们用同样的流程处理手臂和手。首先画出一条手臂的轮廓（图 E5.27），然后调整像素，擦去竖直的分隔线，让手臂看起来与身体相连，如图 E5.28 所示。再增加几个像素，就能画出手的感觉，如图 E5.29 所示。

![图 E5.27](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_27.png)

*图 E5.27*
![图 E5.28](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_28.png)

*图 E5.28*
![图 E5.29](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_29.png)

*图 E5.29*

在图 E5.30 至 E5.32 的截图中，我们正在为角色绘制衣袖。我根据需要添加了几个像素，然后擦去不需要的像素，以画出衣袖的边缘。

![图 E5.30](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_30.png)

*图 E5.30*
![图 E5.31](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_31.png)

*图 E5.31*
![图 E5.32](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_32.png)

*图 E5.32*

现在我们有了一条看起来相当不错的手臂。接下来选中它（图 E5.33），复制、粘贴、水平翻转，再放到身体的另一侧（图 E5.33 和 E5.34）。你应该对这个流程很熟悉了，因为它几乎与之前处理腿部的方法完全一样。如果你觉得这是个新操作，那我恐怕你刚才睡过去了几分钟。

![图 E5.33](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_33.png)

*图 E5.33*
![图 E5.34](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_34.png)

*图 E5.34*
![图 E5.35](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_35.png)

*图 E5.35*
![图 E5.36](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_36.png)

*图 E5.36*

最后，我们只需要擦去肩部多余的线条，如图 E5.36 所示。变！角色的线稿几乎全部完成了！

嗯……不过，我们大概还是应该给这个角色加点头发。我们会用一种非常特定的方式来处理：先画出头发遮盖额头的位置，也就是头发的内侧边缘，然后画出头发的外轮廓，形成头部的两侧和顶部。这个顺序可能不太符合直觉，不过跟着我来，我自有打算。

首先，画出头发垂落在额头上的轮廓。不必太过吹毛求疵，像图 E5.37 那样大致勾勒一下就好。在图 E5.38 中，我画出了头发顶部的大致形状，并加上两个小突起，之后它们会成为耳朵。注意，耳朵底部差不多和鼻子处于同一高度。耳朵顶部通常接近眼睛或眉毛的高度。你会发现，图 E5.39 中最初的线稿可能相当杂乱，不过没关系。只要利用本章前面介绍的线条绘制准则，将线稿清理干净即可，如图 E5.40 所示。

![图 E5.37](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_37.png)

*图 E5.37*
![图 E5.38](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_38.png)

*图 E5.38*
![图 E5.39](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_39.png)

*图 E5.39*
![图 E5.40](../../../../../../assets/notes/00_books/04_gameart/pixelartforgamedevelopers/images/e5_40.png)

*图 E5.40*

瞧！比一只飞奔的乌龟还快，我们的精灵图线稿就完成啦！

***

**译注（术语与图像）：** 本章将 sprite 统一译作“精灵图”，marquee 译作“选框工具”，anti-aliasing 译作“抗锯齿”。图片中的软件界面保留原貌，教程涉及的主要命令已在正文中提供中英文对照；未逐项翻译与教程无关的界面菜单。原书开篇关于镜子和剃刀的句子，是英文 doing lines（画线／吸食粉末状毒品）的双关。原书工具及链接保留其成书时的语境，未核验当前有效性。仅用于学习参考。
