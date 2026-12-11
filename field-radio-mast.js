// Asset: field_radio_mast | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Tactical deployable communications mast with transceiver console, solar battery pack, and rotating Yagi/dish array.

export const meta = {
    id: 'field_radio_mast',
    name: 'Field Radio Mast',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radio_comms', 'pipe_ports'],
    sceneTags: ['radio', 'mast', 'antenna', 'comms', 'military', 'tactical', 'radar', 'signal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mastHeight: { type: 'number', group: 'proportion', default: 3.1, min: 2.4, max: 3.8, step: 0.2 },
        hasDishArray: { type: 'boolean', group: 'structure', default: true },
        hasSolarBattery: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Olive Relay',
            values: { colorway: 'olive_drab', accentColor: '', mastHeight: 3.1, hasDishArray: true, hasSolarBattery: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Mast',
            values: { colorway: 'desert_tan', accentColor: '', mastHeight: 2.4, hasDishArray: false, hasSolarBattery: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Arctic Comms Tower',
            values: { colorway: 'arctic_slate', accentColor: '', mastHeight: 3.8, hasDishArray: true, hasSolarBattery: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Beacon Active',
            values: { colorway: 'olive_drab', accentColor: '#00E5FF', mastHeight: 3.2, hasDishArray: true, hasSolarBattery: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Solar Yagi Unit',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', mastHeight: 2.8, hasDishArray: false, hasSolarBattery: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_command_tent', 'portable_field_generator', 'radar_trailer_unit', 'armored_comms_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mastHeight = clamp(options.mastHeight, 2.4, 3.8, 3.1);
    const hasDishArray = options.hasDishArray !== undefined ? Boolean(options.hasDishArray) : true;
    const hasSolarBattery = options.hasSolarBattery !== undefined ? Boolean(options.hasSolarBattery) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, mastHeight, hasDishArray, hasSolarBattery, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#4F5D46', dark: '#2E343B', dish: '#C7CEB9', brass: '#D4A24C', rubber: '#22262B', glow: '#FF3B30', screen: '#39FF88' },
        desert_tan: { armor: '#B59B74', dark: '#3B3630', dish: '#DDD2BE', brass: '#D4A24C', rubber: '#262320', glow: '#FF9E2C', screen: '#FFBE3D' },
        arctic_slate: { armor: '#6E7F91', dark: '#2A313C', dish: '#DCE4EC', brass: '#B8C4D0', rubber: '#1E232A', glow: '#00E5FF', screen: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);
    const screenHex = resolveHex(accentColor, pal.screen);

    const totalH = mastHeight * S;
    const L = strictLayout({
        S,
        totalH,
        padH: 0.055 * S,
        rFootPad: 0.115 * S,
        legSpread: 0.74 * S,
        baseY: 0.22 * S,
        baseH: 0.28 * S,
        rBase: 0.28 * S,
        radioW: 0.56 * S,
        radioH: 0.42 * S,
        radioD: 0.36 * S,
        radioY: 0.58 * S,
        radioZ: 0.24 * S,
        dispRecess: 0.032 * S,
        rStage1: 0.085 * S,
        rStage2: 0.062 * S,
        rStage3: 0.042 * S,
        stage1TopY: totalH * 0.46,
        stage2TopY: totalH * 0.76,
        mastTopY: totalH,
        rHub: 0.115 * S,
        rDish: 0.34 * S,
        dishDepth: 0.11 * S,
        yagiBoomLen: 0.92 * S,
        rBeacon: 0.052 * S,
        rReel: 0.13 * S,
        hasDishArray,
        hasSolarBattery
    });

    const matArmor = makeMat('mat_mast_armor', 'primary_surface', {
        color: pal.armor,
        roughness: Math.max(0.42, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.24,
        hdrMetalness: 0.42,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_mast_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.80,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_mast_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_mast_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matRotorArmor = makeMat('mat_mast_rotor_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.26,
        hdrMetalness: 0.45,
        aoAxis: 'radial_y'
    });
    const matRotorDish = makeMat('mat_mast_rotor_dish', 'metal_hardware', {
        color: pal.dish,
        roughness: 0.28,
        metalness: 0.52,
        hdrMetalness: 0.84,
        aoAxis: 'radial_y'
    });
    const matRotorDark = makeMat('mat_mast_rotor_dark', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.36,
        metalness: 0.52,
        hdrMetalness: 0.82,
        aoAxis: 'radial_y'
    });
    const matRotorBrass = makeMat('mat_mast_rotor_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBeacon = makeMat('mat_mast_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        aoAxis: 'radial_y',
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matLed = makeMat('mat_mast_led', 'emissive_core', {
        color: screenHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: screenHex,
        emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: screenHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: screenHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matSolarGlass = makeMat('mat_mast_solar_glass', 'glass_clear', {
        color: '#1A3A5C',
        roughness: 0.12,
        metalness: 0.38,
        hdrMetalness: 0.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        const sc = rHex(applied.accentColor, p.screen);
        if (matByName.mat_mast_armor) matByName.mat_mast_armor.color.set(p.armor);
        if (matByName.mat_mast_rotor_armor) matByName.mat_mast_rotor_armor.color.set(p.armor);
        if (matByName.mat_mast_dark) matByName.mat_mast_dark.color.set(p.dark);
        if (matByName.mat_mast_rotor_dark) matByName.mat_mast_rotor_dark.color.set(p.dark);
        if (matByName.mat_mast_rotor_dish) matByName.mat_mast_rotor_dish.color.set(p.dish);
        if (matByName.mat_mast_brass) matByName.mat_mast_brass.color.set(p.brass);
        if (matByName.mat_mast_rotor_brass) matByName.mat_mast_rotor_brass.color.set(p.brass);
        if (matByName.mat_mast_rubber) matByName.mat_mast_rubber.color.set(p.rubber);
        if (matByName.mat_mast_beacon) {
            matByName.mat_mast_beacon.color.set(g);
            setDayEmissive(matByName.mat_mast_beacon, g, 0.32);
            setNightEmissive(matByName.mat_mast_beacon, g, 1.65);
        }
        if (matByName.mat_mast_led) {
            matByName.mat_mast_led.color.set(sc);
            setDayEmissive(matByName.mat_mast_led, sc, 0.35);
            setNightEmissive(matByName.mat_mast_led, sc, 1.45);
        }
    });

    // 1. Primary Base Pedestal & 4 Stabilizer Outriggers
    const baseGroup = [];
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 1.12, 0],
        [L.rBase * 1.12, 0.06 * S],
        [L.rBase, 0.09 * S],
        [L.rBase * 0.94, L.baseH],
        [L.rBase * 0.72, L.baseH + 0.06 * S],
        [0, L.baseH + 0.06 * S]
    ], 8);
    const basePedestal = markNamedPart(makeMesh('mast_base_pedestal', bakeConvexEdgeHighlight(plinthGeo), matArmor));
    basePedestal.position.set(0, 0.09 * S, 0);
    animGroup.add(basePedestal);
    baseGroup.push(basePedestal);

    const centerFootGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.78, 0],
        [L.rBase * 0.72, 0.11 * S],
        [0, 0.11 * S]
    ], 10);
    const centerFoot = makeMesh('mast_center_foot', centerFootGeo, matRubber);
    centerFoot.position.set(0, 0, 0);
    animGroup.add(centerFoot);
    baseGroup.push(centerFoot);

    const footPadGeo = makeLatheProfile([
        [0, 0],
        [L.rFootPad, 0],
        [L.rFootPad * 0.92, L.padH],
        [L.rFootPad * 0.58, L.padH + 0.03 * S],
        [0, L.padH + 0.03 * S]
    ], 12);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const fx = Math.cos(ang) * L.legSpread;
        const fz = Math.sin(ang) * L.legSpread;
        const pad = markNamedPart(makeMesh(`mast_footpad_${i + 1}`, footPadGeo, matRubber));
        pad.position.set(fx, 0, fz);
        animGroup.add(pad);
        baseGroup.push(pad);

        const legStrut = makeStrutBetween(
            `mast_outrigger_${i + 1}`,
            [Math.cos(ang) * L.rBase * 0.82, L.baseY + 0.04 * S, Math.sin(ang) * L.rBase * 0.82],
            [fx, L.padH * 0.85, fz],
            [0.046 * S, 0.038 * S],
            matDark,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        baseGroup.push(legStrut);

        const braceTopY = Math.min(L.stage1TopY - 0.12 * S, 1.18 * S);
        const brace = makeStrutBetween(
            `mast_brace_${i + 1}`,
            [Math.cos(ang) * (L.rStage1 * 0.92), braceTopY, Math.sin(ang) * (L.rStage1 * 0.92)],
            [fx * 0.78, L.padH + 0.06 * S, fz * 0.78],
            [0.022 * S, 0.020 * S],
            matDark,
            { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
        );
        baseGroup.push(brace);

        const pin = makeMesh(`mast_anchor_bolt_${i + 1}`, makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.045 * S], [0, 0.055 * S]], 6), matBrass);
        pin.position.set(fx * 1.04, L.padH * 0.8, fz * 1.04);
        animGroup.add(pin);
    }
    footPadGeo.dispose();

    // 2. Telescoping 3-Stage Mast Column & Locking Collars
    const mastGroup = [];
    const s1BotY = L.baseY + L.baseH * 0.5;
    const stage1Geo = makeLatheProfile([
        [0, s1BotY],
        [L.rStage1, s1BotY],
        [L.rStage1 * 0.96, L.stage1TopY],
        [0, L.stage1TopY]
    ], 14);
    const stage1 = markNamedPart(makeMesh('mast_stage_1', stage1Geo, matArmor));
    animGroup.add(stage1);
    mastGroup.push(stage1);

    const stage2Geo = makeLatheProfile([
        [0, L.stage1TopY - 0.06 * S],
        [L.rStage2, L.stage1TopY - 0.06 * S],
        [L.rStage2 * 0.96, L.stage2TopY],
        [0, L.stage2TopY]
    ], 14);
    const stage2 = markNamedPart(makeMesh('mast_stage_2', stage2Geo, matDark));
    animGroup.add(stage2);
    mastGroup.push(stage2);

    const stage3Geo = makeLatheProfile([
        [0, L.stage2TopY - 0.06 * S],
        [L.rStage3, L.stage2TopY - 0.06 * S],
        [L.rStage3 * 0.95, L.mastTopY + 0.03 * S],
        [0, L.mastTopY + 0.03 * S]
    ], 12);
    const stage3 = markNamedPart(makeMesh('mast_stage_3', stage3Geo, matArmor));
    animGroup.add(stage3);
    mastGroup.push(stage3);

    const collarSpecs = [
        { name: 'mast_collar_1', y: L.stage1TopY, rIn: L.rStage1 * 1.28, h: 0.11 * S },
        { name: 'mast_collar_2', y: L.stage2TopY, rIn: L.rStage2 * 1.32, h: 0.095 * S }
    ];
    for (let c = 0; c < collarSpecs.length; c++) {
        const cs = collarSpecs[c];
        const colGeo = makeLatheProfile([
            [0, -cs.h * 0.5],
            [cs.rIn, -cs.h * 0.5],
            [cs.rIn * 1.06, -cs.h * 0.2],
            [cs.rIn * 1.06, cs.h * 0.2],
            [cs.rIn, cs.h * 0.5],
            [0, cs.h * 0.5]
        ], 12);
        const collar = markNamedPart(makeMesh(cs.name, bakeConvexEdgeHighlight(colGeo), matDark));
        collar.position.set(0, cs.y, 0);
        animGroup.add(collar);
        mastGroup.push(collar);

        const lever = makeMesh(`${cs.name}_lever`, makeRoundedBox(0.08 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5), matBrass);
        lever.position.set(cs.rIn + 0.03 * S, cs.y, 0);
        animGroup.add(lever);
    }

    // Coiled Coaxial Feed Cable spiraling up the mast
    const coaxPts = [];
    const coaxTurns = 5;
    const coaxSamples = 32;
    const coaxBotY = L.radioY + L.radioH * 0.35;
    const coaxTopY = L.mastTopY - 0.12 * S;
    for (let i = 0; i <= coaxSamples; i++) {
        const t = i / coaxSamples;
        const y = coaxBotY + (coaxTopY - coaxBotY) * t;
        const rBaseAtY = y < L.stage1TopY ? L.rStage1 : (y < L.stage2TopY ? L.rStage2 : L.rStage3);
        const rLoop = rBaseAtY + 0.032 * S;
        const a = t * coaxTurns * Math.PI * 2 + Math.PI * 0.35;
        coaxPts.push([Math.cos(a) * rLoop, y, Math.sin(a) * rLoop]);
    }
    const coaxMesh = markNamedPart(makeMesh('mast_coax_cable', makeTaperedTube(coaxPts, 0.013 * S, 36, 6), matRubber));
    animGroup.add(coaxMesh);

    // 3. Rugged Field Transceiver Console (+Z Front) + Back Heatsinks & Ports (-Z)
    const radioBox = markNamedPart(makeMesh(
        'mast_radio_box',
        bakeConvexEdgeHighlight(makeRoundedBox(L.radioW, L.radioH, L.radioD, 0.032 * S, 2, 2.45)),
        matArmor
    ));
    radioBox.position.set(0, L.radioY, L.radioZ);
    animGroup.add(radioBox);
    baseGroup.push(radioBox);

    const mountBracket = makeMesh('mast_radio_bracket', makeRoundedBox(0.24 * S, 0.28 * S, 0.18 * S, 0.018 * S, 1, 2.5), matDark);
    mountBracket.position.set(0, L.radioY, L.radioZ - L.radioD * 0.5 - 0.03 * S);
    animGroup.add(mountBracket);

    const dispW = 0.29 * S;
    const dispH = 0.19 * S;
    const dispBezel = markNamedPart(makeMesh(
        'mast_display_bezel',
        makeRecessedPanel(dispW, dispH, 0.048 * S, 0.022 * S, L.dispRecess, 0.008 * S, { face: '+z' }),
        matDark
    ));
    dispBezel.position.set(-0.08 * S, L.radioY + 0.055 * S, L.radioZ + L.radioD * 0.5 + 0.016 * S);
    animGroup.add(dispBezel);

    const matScreenDecal = makeCanvasDecal('mat_mast_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1714';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(110, 255, 170, 0.22)';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = screenHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let x = 24; x <= w - 24; x += 6) {
            const u = (x - 24) / (w - 48);
            const y = h * 0.56 - Math.sin(u * Math.PI * 5) * (h * 0.18) * (0.4 + 0.6 * Math.sin(u * Math.PI));
            if (x === 24) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = screenHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('148.650 MHz', 24, 46, w - 48);
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('TX LOCK · CH-04', 24, h - 22, w - 48);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: screenHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: screenHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('mast_freq_screen', dispBezel, matScreenDecal, [dispW - 0.055 * S, dispH - 0.055 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: L.dispRecess,
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // Tuning Knobs & Status LEDs on front right of transceiver
    const knobGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.034 * S],
        [0.028 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 10);
    knobGeo.rotateX(Math.PI * 0.5);
    for (let k = 0; k < 2; k++) {
        const knob = makeMesh(`mast_tune_knob_${k + 1}`, knobGeo, matBrass);
        knob.position.set(0.165 * S, L.radioY + (0.095 - k * 0.115) * S, L.radioZ + L.radioD * 0.5 - 0.005 * S);
        animGroup.add(knob);
    }
    knobGeo.dispose();

    const ledMesh = makeMesh('mast_tx_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matLed, false);
    ledMesh.position.set(0.165 * S, L.radioY - 0.11 * S, L.radioZ + L.radioD * 0.5 + 0.004 * S);
    animGroup.add(ledMesh);

    // Speaker Grille Slats below screen
    const slatGeo = makeRoundedBox(0.24 * S, 0.016 * S, 0.02 * S, 0.004 * S, 1, 2.6);
    for (let s = 0; s < 3; s++) {
        const slat = makeMesh(`mast_speaker_slat_${s + 1}`, slatGeo, matDark);
        slat.position.set(-0.08 * S, L.radioY - 0.095 * S - s * 0.028 * S, L.radioZ + L.radioD * 0.5 + 0.005 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Protective Roll-Cage Handles around console sides
    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * (L.radioW * 0.5 - 0.01 * S), L.radioY + 0.14 * S, L.radioZ + L.radioD * 0.42],
            [sgn * (L.radioW * 0.5 + 0.055 * S), L.radioY + 0.14 * S, L.radioZ + L.radioD * 0.56],
            [sgn * (L.radioW * 0.5 + 0.055 * S), L.radioY - 0.14 * S, L.radioZ + L.radioD * 0.56],
            [sgn * (L.radioW * 0.5 - 0.01 * S), L.radioY - 0.14 * S, L.radioZ + L.radioD * 0.42]
        ];
        animGroup.add(makeMesh(`mast_guard_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(handlePts, 0.015 * S, 14, 6), matDark));
    }

    // Back-3/4 Detail: Rear Junction Box, Heatsink Fins, Hazard Stencil & Flanged Ports
    const rearBox = markNamedPart(makeMesh(
        'mast_rear_junction',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.22 * S, 0.024 * S, 2, 2.5)),
        matDark
    ));
    rearBox.position.set(0, L.radioY - 0.02 * S, -0.17 * S);
    animGroup.add(rearBox);

    const finGeo = makeRoundedBox(0.28 * S, 0.020 * S, 0.045 * S, 0.005 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mast_heatsink_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(0, L.radioY - 0.11 * S + f * 0.055 * S, -0.29 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matStencil = makeCanvasDecal('mat_mast_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24292E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5B23A';
        ctx2d.fillRect(0, 0, w, 28);
        ctx2d.fillRect(0, h - 28, w, 28);
        ctx2d.fillStyle = '#EAECEF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF-09 MAST', w * 0.5, h * 0.48, w - 32);
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillStyle = '#E5B23A';
        ctx2d.fillText('24V DC · CAUTION', w * 0.5, h * 0.74, w - 32);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('mast_rear_stencil', rearBox, matStencil, [0.24 * S, 0.11 * S], {
        face: '+y',
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.058 * S, 0.028 * S],
        [0.042 * S, 0.028 * S],
        [0.042 * S, 0.095 * S],
        [0, 0.095 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mast_io_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.18 * S, L.radioY - 0.02 * S, -0.17 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 4. Hero Asymmetry: Cable Reel (+X) & Optional Solar Battery Pack (-X)
    const reelBracket = makeStrutBetween(
        'mast_reel_bracket',
        [L.rStage1 * 0.75, L.radioY + 0.04 * S, 0],
        [0.34 * S, L.radioY + 0.04 * S, -0.02 * S],
        0.024 * S,
        matDark,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    baseGroup.push(reelBracket);

    const reelGeo = makeLatheProfile([
        [0, -0.065 * S],
        [L.rReel, -0.065 * S],
        [L.rReel, -0.046 * S],
        [L.rReel * 0.62, -0.046 * S],
        [L.rReel * 0.62, 0.046 * S],
        [L.rReel, 0.046 * S],
        [L.rReel, 0.065 * S],
        [0, 0.065 * S]
    ], 14);
    reelGeo.rotateZ(-Math.PI * 0.5);
    const cableReel = markNamedPart(makeMesh('mast_cable_reel', reelGeo, matDark));
    cableReel.position.set(0.36 * S, L.radioY + 0.04 * S, -0.02 * S);
    animGroup.add(cableReel);
    baseGroup.push(cableReel);

    const spoolWire = makeMesh('mast_spool_wire', new THREE.CylinderGeometry(L.rReel * 0.82, L.rReel * 0.82, 0.088 * S, 12), matRubber);
    spoolWire.rotation.z = Math.PI * 0.5;
    spoolWire.position.set(0.36 * S, L.radioY + 0.04 * S, -0.02 * S);
    animGroup.add(spoolWire);

    if (L.hasSolarBattery) {
        const batCase = markNamedPart(makeMesh(
            'mast_battery_case',
            bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.28 * S, 0.28 * S, 0.026 * S, 2, 2.5)),
            matArmor
        ));
        batCase.position.set(-0.48 * S, 0.14 * S, -0.02 * S);
        animGroup.add(batCase);
        baseGroup.push(batCase);

        const batFeet = makeMesh('mast_battery_pad', makeRoundedBox(0.36 * S, 0.04 * S, 0.30 * S, 0.012 * S, 1, 2.5), matRubber);
        batFeet.position.set(-0.48 * S, 0.02 * S, -0.02 * S);
        animGroup.add(batFeet);

        makeStrutBetween(
            'mast_solar_post',
            [-0.48 * S, 0.26 * S, -0.02 * S],
            [-0.50 * S, 0.68 * S, -0.06 * S],
            0.026 * S,
            matDark,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );

        const solarFrame = markNamedPart(makeMesh(
            'mast_solar_panel',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.036 * S, 0.56 * S, 0.012 * S, 2, 2.55)),
            matDark
        ));
        solarFrame.position.set(-0.50 * S, 0.72 * S, -0.06 * S);
        solarFrame.rotation.set(0.42, 0.18, 0.24);
        animGroup.add(solarFrame);
        baseGroup.push(solarFrame);

        const matSolarDecal = makeCanvasDecal('mat_mast_solar_grid', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#122846';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6AA8E8';
            ctx2d.lineWidth = 4;
            for (let x = 32; x < w; x += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(x, 8); ctx2d.lineTo(x, h - 8); ctx2d.stroke();
            }
            for (let y = 32; y < h; y += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(8, y); ctx2d.lineTo(w - 8, y); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#B8D4F0';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
        }, { width: 256, height: 256, transparent: false, roughness: 0.14, metalness: 0.35 });
        mountSurfaceDecal('mast_solar_cells', solarFrame, matSolarDecal, [0.40 * S, 0.50 * S], {
            face: '+y',
            surfaceOffset: 0.005 * S,
            parent: solarFrame
        });

        const pwrCablePts = [
            [-0.33 * S, 0.22 * S, -0.02 * S],
            [-0.24 * S, 0.34 * S, 0.06 * S],
            [-0.22 * S, L.radioY - 0.06 * S, L.radioZ - 0.04 * S]
        ];
        animGroup.add(makeMesh('mast_power_cable', makeTaperedTube(pwrCablePts, 0.018 * S, 14, 6), matRubber));
    }

    // 5. Rotating Masthead Assembly (rotor_pivot at mastTopY, Y-axis continuous sweep)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.mastTopY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.08 * S],
        [L.rHub * 0.92, -0.08 * S],
        [L.rHub, -0.03 * S],
        [L.rHub, 0.12 * S],
        [L.rHub * 0.82, 0.17 * S],
        [0, 0.17 * S]
    ], 14);
    const headHub = markNamedPart(makeMesh('mast_head_hub', bakeConvexEdgeHighlight(hubGeo), matRotorArmor));
    rotorPivot.add(headHub);

    const slewRing = makeMesh('mast_slew_ring', makeLatheProfile([
        [0, -0.095 * S],
        [L.rHub * 1.12, -0.095 * S],
        [L.rHub * 1.12, -0.055 * S],
        [0, -0.055 * S]
    ], 14), matRotorBrass);
    rotorPivot.add(slewRing);

    // Directional Yagi-Uda Antenna Array centered on rotorPivot
    const boomZShift = L.hasDishArray ? -0.08 * S : 0.0;
    const yagiBoom = markNamedPart(makeMesh(
        'mast_yagi_boom',
        makeRoundedBox(0.038 * S, 0.038 * S, L.yagiBoomLen, 0.01 * S, 1, 2.5),
        matRotorDark
    ));
    yagiBoom.position.set(0, 0.05 * S, boomZShift);
    rotorPivot.add(yagiBoom);

    const yagiOffsets = [
        { z: -0.40 * S, w: 0.72 * S },
        { z: -0.20 * S, w: 0.62 * S },
        { z: 0.02 * S, w: 0.52 * S },
        { z: 0.22 * S, w: 0.44 * S },
        { z: 0.40 * S, w: 0.36 * S }
    ];
    for (let e = 0; e < yagiOffsets.length; e++) {
        const el = yagiOffsets[e];
        const bar = makeMesh(
            `mast_yagi_elem_${e + 1}`,
            makeRoundedBox(el.w, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6),
            matRotorDish
        );
        bar.position.set(0, 0.05 * S, el.z + boomZShift);
        rotorPivot.add(bar);
    }

    // Twin Rear Whip Aerials on Masthead
    for (const sgn of [-1, 1]) {
        const whip = makeStrutBetween(
            `mast_whip_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.075 * S, 0.14 * S, -0.04 * S],
            [sgn * 0.14 * S, 0.62 * S, -0.14 * S],
            [0.012 * S, 0.005 * S],
            matRotorDark,
            { embed: 0.015 * S, radialSeg: 6, parent: rotorPivot }
        );
        rotorPivot.add(whip);
    }

    // Optional Parabolic Comms Dish mounted forward on rotorPivot
    if (L.hasDishArray) {
        const dishZ = 0.18 * S;
        const dishY = 0.08 * S;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.45, L.dishDepth * 0.22],
            [L.rDish * 0.85, L.dishDepth * 0.68],
            [L.rDish, L.dishDepth],
            [L.rDish, L.dishDepth + 0.022 * S],
            [L.rDish * 0.92, L.dishDepth + 0.022 * S],
            [L.rDish * 0.78, L.dishDepth * 0.72],
            [L.rDish * 0.40, L.dishDepth * 0.30],
            [0, 0.028 * S]
        ], 18);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('mast_parabolic_dish', dishGeo, matRotorDish));
        dishMesh.position.set(0, dishY, dishZ);
        rotorPivot.add(dishMesh);

        const dishYoke = makeMesh('mast_dish_yoke', makeRoundedBox(0.11 * S, 0.11 * S, 0.14 * S, 0.018 * S, 1, 2.5), matRotorDark);
        dishYoke.position.set(0, dishY, dishZ - 0.06 * S);
        rotorPivot.add(dishYoke);

        const feedHead = makeMesh('mast_dish_feedhorn', makeLatheProfile([
            [0, 0],
            [0.042 * S, 0],
            [0.032 * S, 0.075 * S],
            [0, 0.085 * S]
        ], 10), matRotorBrass);
        feedHead.rotation.x = Math.PI * 0.5;
        feedHead.position.set(0, dishY, dishZ + L.dishDepth + 0.13 * S);
        rotorPivot.add(feedHead);

        const feedAngles = [Math.PI * 0.5, Math.PI * 1.167, Math.PI * 1.833];
        for (let f = 0; f < 3; f++) {
            const fa = feedAngles[f];
            makeStrutBetween(
                `mast_feed_strut_${f + 1}`,
                [Math.cos(fa) * L.rDish * 0.82, dishY + Math.sin(fa) * L.rDish * 0.82, dishZ + L.dishDepth * 0.78],
                [0, dishY, dishZ + L.dishDepth + 0.16 * S],
                0.009 * S,
                matRotorDark,
                { embed: 0.012 * S, radialSeg: 6, parent: rotorPivot }
            );
        }
    }

    // Top Aviation Obstruction Beacon (localized <= 10% emissive accent)
    const beaconBase = makeMesh('mast_beacon_base', makeLatheProfile([
        [0, 0],
        [L.rBeacon * 1.25, 0],
        [L.rBeacon * 1.05, 0.045 * S],
        [0, 0.045 * S]
    ], 10), matRotorDark);
    beaconBase.position.set(0, 0.165 * S, 0);
    rotorPivot.add(beaconBase);

    const beaconDome = markNamedPart(makeMesh('mast_obstruction_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matBeacon, false));
    beaconDome.position.set(0, 0.22 * S, 0);
    rotorPivot.add(beaconDome);

    // 6. Standard Hardware Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.27 * S, L.radioY - 0.02 * S, -0.17 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.27 * S, L.radioY - 0.02 * S, -0.17 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_mast_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(mastGroup, { name: 'col_mast_column', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_mast_head', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}