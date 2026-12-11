// Asset: portable_mp3_player | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Web3D Showcase: Chunky Y2K/Hi-Fi Click-Wheel MP3 Player with Optional DAC Dock & Audio Plug
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'portable_mp3_player',
    name: 'Portable MP3 Player',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'music_player', 'interactive_dial'],
    sceneTags: ['mp3', 'player', 'audio', 'music', 'ecommerce', 'product', 'tech', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_snow', options: ['classic_snow', 'midnight_slate', 'sunset_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyThickness: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasDock: { type: 'boolean', group: 'structure', default: true },
        hasHeadphonePlug: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Snow Docked',
            values: { colorway: 'classic_snow', accentColor: '', bodyThickness: 0.16, hasDock: true, hasHeadphonePlug: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Slim Slate Handheld',
            values: { colorway: 'midnight_slate', accentColor: '', bodyThickness: 0.12, hasDock: false, hasHeadphonePlug: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Hi-Fi Sunset Studio',
            values: { colorway: 'sunset_orange', accentColor: '', bodyThickness: 0.22, hasDock: true, hasHeadphonePlug: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Neon Session',
            values: { colorway: 'midnight_slate', accentColor: '#00E5FF', bodyThickness: 0.16, hasDock: true, hasHeadphonePlug: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sunset Wired Edition',
            values: { colorway: 'sunset_orange', accentColor: '#FF9E2C', bodyThickness: 0.18, hasDock: false, hasHeadphonePlug: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['wireless_studio_headphones', 'retro_cassette_deck', 'desktop_dac_amplifier', 'vinyl_record_turntable'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_snow', 'midnight_slate', 'sunset_orange'], 'classic_snow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyThickness = clamp(options.bodyThickness, 0.12, 0.22, 0.16);
    const hasDock = options.hasDock !== undefined ? Boolean(options.hasDock) : true;
    const hasHeadphonePlug = options.hasHeadphonePlug !== undefined ? Boolean(options.hasHeadphonePlug) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyThickness, hasDock, hasHeadphonePlug, nightMode, scale: S });

    const PALETTES = {
        classic_snow: { body: '#F2F4F8', wheel: '#DDE3EC', steel: '#BCC6D2', trim: '#262C36', glow: '#00E5FF', hold: '#FF9E2C' },
        midnight_slate: { body: '#2C3340', wheel: '#1F242E', steel: '#8B97A8', trim: '#171B22', glow: '#00E5FF', hold: '#FF3B6B' },
        sunset_orange: { body: '#E86A38', wheel: '#F7EFE6', steel: '#C2CCD6', trim: '#282423', glow: '#FF9E2C', hold: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_snow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const dockH = hasDock ? 0.17 * S : 0;
    const bodyH = 0.92 * S;
    const bodyW = 0.56 * S;
    const bodyD = bodyThickness * S;
    const frontD = bodyD * 0.58;
    const backD = bodyD * 0.42;
    const baseLiftY = hasDock ? dockH - 0.032 * S : 0.022 * S;
    const bodyCenterY = baseLiftY + bodyH * 0.5;
    const frontFaceZ = bodyD * 0.5;
    const backFaceZ = -bodyD * 0.5;
    const seamZ = frontFaceZ - frontD;

    const L = strictLayout({
        S,
        dockW: 0.74 * S,
        dockH,
        dockD: 0.54 * S,
        bodyW,
        bodyH,
        bodyD,
        frontD,
        backD,
        baseLiftY,
        bodyCenterY,
        topY: baseLiftY + bodyH,
        frontFaceZ,
        backFaceZ,
        seamZ,
        screenW: 0.44 * S,
        screenH: 0.34 * S,
        screenY: bodyCenterY + 0.22 * S,
        wheelY: bodyCenterY - 0.21 * S,
        rWheelOut: 0.195 * S,
        rCenterBtn: 0.072 * S,
        rJack: 0.028 * S,
        rOrbit: 0.48 * S,
        smoothness: roleProfile.smoothness
    });

    const matBody = makeMat('mat_mp3_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.55
    });
    const matSteel = makeMat('mat_mp3_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_mp3_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_mp3_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matWheel = makeMat('mat_mp3_wheel', 'secondary_trim', {
        color: pal.wheel, roughness: 0.56, metalness: 0.04
    });
    const matHold = makeMat('mat_mp3_hold', 'cloth_accent', {
        color: pal.hold, roughness: 0.42, metalness: 0.08
    });
    const matGlass = makeMat('mat_mp3_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mp3_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_snow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mp3_body) matByName.mat_mp3_body.color.set(p.body);
        if (matByName.mat_mp3_wheel) matByName.mat_mp3_wheel.color.set(p.wheel);
        if (matByName.mat_mp3_steel) matByName.mat_mp3_steel.color.set(p.steel);
        if (matByName.mat_mp3_trim) matByName.mat_mp3_trim.color.set(p.trim);
        if (matByName.mat_mp3_hold) matByName.mat_mp3_hold.color.set(p.hold);
        if (matByName.mat_mp3_glow) {
            matByName.mat_mp3_glow.color.set(g);
            setDayEmissive(matByName.mat_mp3_glow, g, 0.35);
            setNightEmissive(matByName.mat_mp3_glow, g, 1.45);
        }
        if (matByName.mat_mp3_screen_decal) {
            setDayEmissive(matByName.mat_mp3_screen_decal, g, 0.28);
            setNightEmissive(matByName.mat_mp3_screen_decal, g, 1.15);
        }
        if (matByName.mat_mp3_plaque_decal) {
            setDayEmissive(matByName.mat_mp3_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_mp3_plaque_decal, g, 1.25);
        }
    });

    // ---- Main Two-Tone Sandwich Chassis ----
    const frontShell = markNamedPart(makeMesh(
        'mp3_front_shell',
        makeRoundedBox(L.bodyW, L.bodyH, L.frontD, 0.056 * S, 3, 2.6),
        matBody
    ));
    frontShell.position.set(0, L.bodyCenterY, L.seamZ + L.frontD * 0.5);

    const backShell = markNamedPart(makeMesh(
        'mp3_back_shell',
        makeRoundedBox(L.bodyW - 0.016 * S, L.bodyH - 0.016 * S, L.backD + 0.010 * S, 0.052 * S, 3, 2.6),
        matSteel
    ));
    backShell.position.set(0, L.bodyCenterY, L.backFaceZ + L.backD * 0.5 + 0.005 * S);

    const midBand = makeMesh(
        'mp3_mid_band',
        makeRoundedBox(L.bodyW + 0.012 * S, L.bodyH + 0.012 * S, 0.022 * S, 0.058 * S, 2, 2.6),
        matTrim
    );
    midBand.position.set(0, L.bodyCenterY, L.seamZ);
    animGroup.add(frontShell, backShell, midBand);

    // ---- Upper Display Bay, Now-Playing UI Decal & Protective Glass ----
    const screenBezel = markNamedPart(makeMesh(
        'mp3_screen_bezel',
        makeRecessedPanel(L.screenW, L.screenH, 0.030 * S, 0.022 * S, 0.018 * S, 0.005 * S),
        matTrim
    ));
    screenBezel.position.set(0, L.screenY, L.frontFaceZ + 0.010 * S);

    const screenInnerW = L.screenW - 0.048 * S;
    const screenInnerH = L.screenH - 0.048 * S;
    const screenBacking = makeMesh(
        'mp3_screen_backing',
        makeRoundedBox(screenInnerW, screenInnerH, 0.008 * S, 0.003 * S, 2, 2.4),
        matTrim
    );
    screenBacking.position.set(0, L.screenY, L.frontFaceZ + 0.011 * S);

    const matScreenDecal = makeCanvasDecal('mat_mp3_screen_decal', (ctx2d, w, h) => {
        const bg = ctx2d.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, '#0D1524');
        bg.addColorStop(1, '#16243D');
        ctx2d.fillStyle = bg;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.fillStyle = '#1E3152';
        ctx2d.fillRect(0, 0, w, 54);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('NOW PLAYING', 22, 36, 260);
        ctx2d.strokeStyle = '#9FE8FF';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(w - 78, 16, 52, 24);
        ctx2d.fillStyle = '#4ADE80';
        ctx2d.fillRect(w - 72, 22, 36, 12);

        ctx2d.fillStyle = '#233A60';
        ctx2d.fillRect(24, 76, 152, 152);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(100, 152, 54, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#0D1524';
        ctx2d.beginPath();
        ctx2d.arc(100, 152, 18, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('NEON DRIFT', 196, 118, 290);
        ctx2d.fillStyle = '#9BB8D8';
        ctx2d.font = '22px sans-serif';
        ctx2d.fillText('OPENPOLY HI-FI', 196, 152, 290);

        const bars = [0.45, 0.82, 0.65, 1.0, 0.58, 0.90, 0.42, 0.76, 0.60, 0.86];
        for (let i = 0; i < bars.length; i++) {
            const bh = Math.round(bars[i] * 56);
            ctx2d.fillStyle = i % 2 === 0 ? glowHex : '#FF9E2C';
            ctx2d.fillRect(196 + i * 28, 226 - bh, 18, bh);
        }

        ctx2d.fillStyle = '#273B5C';
        ctx2d.fillRect(24, 276, w - 48, 18);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 276, (w - 48) * 0.64, 18);
        ctx2d.fillStyle = '#D7E6F7';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('02:41', 24, 326, 100);
        ctx2d.fillText('04:12', w - 82, 326, 100);
    }, {
        width: 512, height: 360, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const screenGlass = makeMesh(
        'mp3_screen_glass',
        makeRoundedBox(screenInnerW + 0.008 * S, screenInnerH + 0.008 * S, 0.005 * S, 0.003 * S, 2, 2.5),
        matGlass,
        false
    );
    screenGlass.position.set(0, L.screenY, L.frontFaceZ + 0.0245 * S);
    animGroup.add(screenBezel, screenBacking, screenGlass);
    mountSurfaceDecal('mp3_screen_ui_face', screenBacking, matScreenDecal, [screenInnerW * 0.96, screenInnerH * 0.96], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- Iconic Click-Wheel Assembly & Core Select Pivot ----
    const wheelThick = 0.022 * S;
    const wheelGeo = makeLatheProfile([
        [0, -wheelThick * 0.5],
        [L.rWheelOut - 0.008 * S, -wheelThick * 0.5],
        [L.rWheelOut, -wheelThick * 0.5 + 0.006 * S],
        [L.rWheelOut, wheelThick * 0.5 - 0.006 * S],
        [L.rWheelOut - 0.008 * S, wheelThick * 0.5],
        [0, wheelThick * 0.5]
    ], 32);
    const wheelDisc = markNamedPart(makeMesh('mp3_click_wheel', wheelGeo, matWheel));
    wheelDisc.rotation.x = Math.PI * 0.5;
    wheelDisc.position.set(0, L.wheelY, L.frontFaceZ + 0.004 * S);
    animGroup.add(wheelDisc);

    const matWheelDecal = makeCanvasDecal('mat_mp3_wheel_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(70, 82, 100, 0.45)';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#4B5565';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MENU', cx, h * 0.16, 160);
        ctx2d.fillText('PLAY', cx, h * 0.84, 160);
        ctx2d.fillText('<<', w * 0.17, cy, 90);
        ctx2d.fillText('>>', w * 0.83, cy, 90);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.52 });

    const wheelDecalDiam = (L.rWheelOut - 0.008 * S) * 1.80;
    mountSurfaceDecal('mp3_wheel_glyphs', wheelDisc, matWheelDecal, [wheelDecalDiam, wheelDecalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const wheelLedGeo = new THREE.TorusGeometry(L.rCenterBtn + 0.010 * S, 0.0055 * S, 8, 24);
    const wheelLedRing = makeMesh('mp3_wheel_led_ring', wheelLedGeo, matGlow, false);
    wheelLedRing.position.set(0, L.wheelY, L.frontFaceZ + 0.017 * S);
    animGroup.add(wheelLedRing);
    wheelLedGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const pipOffsets = [
        ['n', 0, L.rWheelOut * 0.86],
        ['s', 0, -L.rWheelOut * 0.86],
        ['l', L.rWheelOut * 0.86, 0],
        ['r', -L.rWheelOut * 0.86, 0]
    ];
    for (const [tag, px, py] of pipOffsets) {
        const pip = makeMesh(`mp3_wheel_pip_${tag}`, pipGeo, matSteel);
        pip.position.set(px, L.wheelY + py, L.frontFaceZ + 0.016 * S);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wheelY, L.frontFaceZ + 0.019 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const centerBtnGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rCenterBtn, -0.006 * S],
        [L.rCenterBtn, 0.008 * S],
        [L.rCenterBtn * 0.84, 0.014 * S],
        [0, 0.015 * S]
    ], 24);
    const centerBtn = markNamedPart(makeMesh('mp3_center_button', centerBtnGeo, matSteel));
    centerBtn.rotation.x = Math.PI * 0.5;
    const centerGem = makeMesh('mp3_center_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
    centerGem.position.set(0, 0, 0.016 * S);
    corePivot.add(centerBtn, centerGem);

    // ---- Top, Side & Bottom Tactile Hardware ----
    const holdBezel = makeMesh('mp3_hold_bezel', makeRoundedBox(0.12 * S, 0.022 * S, 0.048 * S, 0.006 * S, 2, 2.5), matTrim);
    holdBezel.position.set(0.14 * S, L.topY + 0.005 * S, 0);
    const holdSlider = markNamedPart(makeMesh('mp3_hold_slider', makeRoundedBox(0.048 * S, 0.020 * S, 0.032 * S, 0.005 * S, 2, 2.4), matHold));
    holdSlider.position.set(0.16 * S, L.topY + 0.018 * S, 0);

    const jackCollarGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rJack, -0.012 * S],
        [L.rJack, 0.014 * S],
        [L.rJack * 0.76, 0.018 * S],
        [0, 0.018 * S]
    ], 18);
    const jackCollar = markNamedPart(makeMesh('mp3_jack_collar', jackCollarGeo, matBrass));
    jackCollar.position.set(-0.15 * S, L.topY + 0.002 * S, 0);

    const volBezel = makeMesh('mp3_vol_bezel', makeRoundedBox(0.024 * S, 0.20 * S, 0.052 * S, 0.006 * S, 2, 2.5), matTrim);
    volBezel.position.set(-L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY + 0.14 * S, 0);
    const volUp = makeMesh('mp3_vol_btn_up', makeRoundedBox(0.020 * S, 0.068 * S, 0.034 * S, 0.005 * S, 2, 2.4), matSteel);
    volUp.position.set(-L.bodyW * 0.5 - 0.014 * S, L.bodyCenterY + 0.185 * S, 0);
    const volDn = makeMesh('mp3_vol_btn_dn', makeRoundedBox(0.020 * S, 0.068 * S, 0.034 * S, 0.005 * S, 2, 2.4), matSteel);
    volDn.position.set(-L.bodyW * 0.5 - 0.014 * S, L.bodyCenterY + 0.095 * S, 0);

    const lanyardGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16);
    const lanyardLoop = makeMesh('mp3_lanyard_loop', lanyardGeo, matSteel);
    lanyardLoop.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyCenterY - 0.30 * S, 0);
    lanyardGeo.dispose();

    const bottomPort = makeMesh('mp3_bottom_port', makeRecessedPanel(0.18 * S, 0.026 * S, 0.046 * S, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' }), matTrim);
    bottomPort.position.set(0, L.baseLiftY + 0.004 * S, 0);

    const footGeo = makeRoundedBox(0.09 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.4);
    const footL = makeMesh('mp3_foot_l', footGeo, matTrim);
    footL.position.set(0.17 * S, L.baseLiftY - 0.008 * S, 0);
    const footR = makeMesh('mp3_foot_r', footGeo, matTrim);
    footR.position.set(-0.17 * S, L.baseLiftY - 0.008 * S, 0);
    footGeo.dispose();

    animGroup.add(holdBezel, holdSlider, jackCollar, volBezel, volUp, volDn, lanyardLoop, bottomPort, footL, footR);

    // ---- Rear 3/4 Polish: Spec Plate, Belt Clip & Corner Fasteners ----
    const rearRecess = markNamedPart(makeMesh(
        'mp3_rear_recess',
        makeRecessedPanel(L.bodyW * 0.72, L.bodyH * 0.32, 0.026 * S, 0.018 * S, 0.014 * S, 0.004 * S),
        matTrim
    ));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.bodyCenterY - 0.16 * S, L.backFaceZ - 0.008 * S);

    const rearBackingW = L.bodyW * 0.62;
    const rearBackingH = L.bodyH * 0.24;
    const rearBacking = makeMesh('mp3_rear_spec_backing', makeRoundedBox(rearBackingW, rearBackingH, 0.008 * S, 0.003 * S, 2, 2.4), matSteel);
    rearBacking.position.set(0, L.bodyCenterY - 0.16 * S, L.backFaceZ - 0.009 * S);

    const matRearSpec = makeCanvasDecal('mat_mp3_rear_spec', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D2430';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#9BA8B8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E5ECF4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPENPOLY AUDIO', w * 0.5, 76, 440);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('64GB HI-FI · MODEL OP-01', w * 0.5, 134, 440);
        ctx2d.fillStyle = '#8C99AA';
        ctx2d.font = '20px sans-serif';
        ctx2d.fillText('24-BIT DAC · SERIAL 0042-V1', w * 0.5, 192, 440);
    }, { width: 512, height: 240, roughness: 0.36 });

    const clipHinge = makeMesh('mp3_rear_clip_hinge', makeRoundedBox(0.24 * S, 0.056 * S, 0.042 * S, 0.012 * S, 2, 2.5), matTrim);
    clipHinge.position.set(0, L.bodyCenterY + 0.24 * S, L.backFaceZ - 0.016 * S);
    const beltClip = markNamedPart(makeMesh('mp3_rear_belt_clip', makeRoundedBox(0.20 * S, 0.30 * S, 0.022 * S, 0.010 * S, 2, 2.6), matBody));
    beltClip.position.set(0, L.bodyCenterY + 0.13 * S, L.backFaceZ - 0.036 * S);

    const screwGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.012 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`mp3_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * (L.bodyW * 0.38), L.bodyCenterY + sy * (L.bodyH * 0.40), L.backFaceZ - 0.002 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();
    animGroup.add(rearRecess, rearBacking, clipHinge, beltClip);
    mountSurfaceDecal('mp3_rear_spec_face', rearBacking, matRearSpec, [rearBackingW * 0.94, rearBackingH * 0.94], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- Optional Structure 1: Hi-Res DAC Charging Dock Pedestal ----
    if (hasDock) {
        const dockBase = markNamedPart(makeMesh(
            'mp3_dock_base',
            makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.042 * S, 3, 2.6),
            matTrim
        ));
        dockBase.position.set(0, L.dockH * 0.5, 0);

        const dockCollar = makeMesh(
            'mp3_dock_collar',
            makeRoundedBox(L.bodyW + 0.075 * S, 0.046 * S, L.bodyD + 0.075 * S, 0.022 * S, 2, 2.6),
            matSteel
        );
        dockCollar.position.set(0, L.dockH + 0.008 * S, 0);

        const dockRearJack = makeMesh('mp3_dock_rear_port', makeRoundedBox(0.22 * S, 0.068 * S, 0.038 * S, 0.010 * S, 2, 2.4), matSteel);
        dockRearJack.position.set(0, L.dockH * 0.46, -L.dockD * 0.5 - 0.006 * S);

        const dockFootGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const df = makeMesh(`mp3_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dockFootGeo, matSteel);
                df.position.set(sx * (L.dockW * 0.38), 0.012 * S, sz * (L.dockD * 0.36));
                animGroup.add(df);
            }
        }
        dockFootGeo.dispose();
        animGroup.add(dockBase, dockCollar, dockRearJack);

        const plaqueHousing = markNamedPart(makeMesh(
            'mp3_dock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.040 * S, 0.012 * S, 2, 2.6),
            matSteel
        ));
        mountOnBounds(plaqueHousing, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_mp3_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#101622';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('HI-RES DAC DOCK', 36, 70, 340);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('24-BIT / 192KHZ', 36, 118, 280);
            for (let i = 0; i < 4; i++) {
                ctx2d.fillStyle = i < 3 ? glowHex : '#2D3A4F';
                ctx2d.fillRect(384 + i * 24, 52, 16, 62);
            }
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('mp3_dock_plaque_face', plaqueHousing, matPlaque, [0.30 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // ---- Optional Structure 2: 3.5mm Headphone Plug, Cable & Orbiting Acoustic Ring ----
    if (hasHeadphonePlug) {
        const plugGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0],
            [0.024 * S, 0.016 * S],
            [0.024 * S, 0.072 * S],
            [0.016 * S, 0.088 * S],
            [0.014 * S, 0.118 * S],
            [0, 0.118 * S]
        ], 16);
        const plugMesh = markNamedPart(makeMesh('mp3_headphone_plug', plugGeo, matSteel));
        plugMesh.position.set(-0.15 * S, L.topY + 0.014 * S, 0);

        const plugRing = makeMesh('mp3_plug_accent_band', new THREE.TorusGeometry(0.024 * S, 0.004 * S, 8, 16), matBrass);
        plugRing.rotation.x = Math.PI * 0.5;
        plugRing.position.set(-0.15 * S, L.topY + 0.056 * S, 0);

        const cablePts = [
            [-0.15 * S, L.topY + 0.115 * S, 0],
            [-0.22 * S, L.topY + 0.175 * S, -0.02 * S],
            [-0.36 * S, L.topY + 0.06 * S, -0.04 * S],
            [-0.41 * S, L.bodyCenterY + 0.06 * S, 0.02 * S],
            [-0.38 * S, L.bodyCenterY - 0.16 * S, 0.08 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.011 * S, 0.011 * S, 0.010 * S, 0.010 * S, 0.011 * S], 22, 10, {
            widthHint: [0, 0, 1], capEnds: true
        });
        const cableMesh = markNamedPart(makeMesh('mp3_headphone_cable', cableGeo, matTrim));

        const budBody = makeMesh('mp3_earbud_shell', makeRoundedBox(0.072 * S, 0.078 * S, 0.064 * S, 0.028 * S, 2, 2.5), matBody);
        budBody.position.set(-0.38 * S, L.bodyCenterY - 0.18 * S, 0.085 * S);
        const budTip = makeMesh('mp3_earbud_tip', new THREE.SphereGeometry(0.028 * S, 12, 10), matTrim);
        budTip.position.set(-0.345 * S, L.bodyCenterY - 0.18 * S, 0.105 * S);
        animGroup.add(plugMesh, plugRing, cableMesh, budBody, budTip);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.014 * S, 8, 32);
        const orbitRing = makeMesh('mp3_acoustic_orbit_ring', orbitGeo, matSteel);
        orbitRing.rotation.set(0.52, 0, -0.28);
        ringPivot.add(orbitRing);
        orbitGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const bead = makeMesh(`mp3_orbit_beat_${sgn > 0 ? 'l' : 'r'}`, beadGeo, matGlow, false);
            bead.position.set(sgn * L.rOrbit * 0.96, sgn * 0.13 * S, 0);
            ringPivot.add(bead);
        }
        beadGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topY + (hasHeadphonePlug ? 0.24 : 0.14) * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_mp3_player_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}