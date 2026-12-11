// Asset: bakery_dough_mixer | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Commercial Spiral Bakery Dough Mixer (16C_precision_machinery · rotary_mechanism)
// Counter-rotating stainless bowl + helical spiral dough hook + hinged safety guard + tactile side control console

export const meta = {
    id: 'bakery_dough_mixer',
    name: 'Bakery Spiral Dough Mixer',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'food_processing', 'hinged_guard'],
    sceneTags: ['bakery', 'dough', 'mixer', 'kitchen', 'factory', 'machinery', 'industrial', 'commercial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_cream', options: ['artisan_cream', 'bistro_red', 'stainless_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        hasDoughBatch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Cream Spiral Mixer', values: { colorway: 'artisan_cream', accentColor: '', bowlSize: 1.0, hasSafetyGuard: true, hasDoughBatch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stainless Unit', values: { colorway: 'stainless_pro', accentColor: '', bowlSize: 0.85, hasSafetyGuard: false, hasDoughBatch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bistro 120L Mixer', values: { colorway: 'bistro_red', accentColor: '', bowlSize: 1.18, hasSafetyGuard: true, hasDoughBatch: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Pre-Dawn Bakery Shift', values: { colorway: 'artisan_cream', accentColor: '#FF9E2C', bowlSize: 1.05, hasSafetyGuard: true, hasDoughBatch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Bowl Bistro Red', values: { colorway: 'bistro_red', accentColor: '#00E5FF', bowlSize: 1.05, hasSafetyGuard: false, hasDoughBatch: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['bakery_deck_oven', 'dough_sheeter_machine', 'bakery_proofing_cabinet', 'stainless_prep_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_cream', 'bistro_red', 'stainless_pro'], 'artisan_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlSize = clamp(options.bowlSize, 0.85, 1.18, 1.0);
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const hasDoughBatch = options.hasDoughBatch !== undefined ? Boolean(options.hasDoughBatch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, bowlSize, hasSafetyGuard, hasDoughBatch, nightMode, scale: S });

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
        artisan_cream: { body: '#F2EBE0', trim: '#363C46', brass: '#D4A24C', glow: '#3FB950', badgeBg: '#2B313B' },
        bistro_red: { body: '#C93B4B', trim: '#2E333C', brass: '#DFB15B', glow: '#FF9E2C', badgeBg: '#22262E' },
        stainless_pro: { body: '#BCC6D1', trim: '#3B424D', brass: '#B8C4D0', glow: '#00E5FF', badgeBg: '#1F252E' }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);
    const rBowlOuter = 0.285 * S * bowlSize;
    const bowlWall = 0.018 * S;
    const rBowlInner = rBowlOuter - bowlWall;
    const bowlH = 0.36 * S * (0.92 + 0.08 * bowlSize);
    const feetH = 0.055 * S;
    const baseH = 0.21 * S;
    const turntableH = 0.036 * S;
    const turntableTopY = feetH + baseH + turntableH;
    const bowlTopY = turntableTopY + bowlH;
    const headBotY = bowlTopY + 0.085 * S;
    const headH = 0.245 * S;
    const headTopY = headBotY + headH;
    const bowlCenterZ = 0.20 * S;
    const colCenterZ = -0.25 * S;
    const colW = 0.46 * S;
    const colD = 0.40 * S;
    const baseW = Math.max(0.60 * S, rBowlOuter * 2.08);
    const baseD = (bowlCenterZ + rBowlOuter + 0.07 * S) - (colCenterZ - colD * 0.5 - 0.05 * S);
    const baseCenterZ = ((bowlCenterZ + rBowlOuter + 0.07 * S) + (colCenterZ - colD * 0.5 - 0.05 * S)) * 0.5;

    const L = strictLayout({
        S,
        bowlSize,
        smooth,
        feetH,
        baseW,
        baseH,
        baseD,
        baseCenterZ,
        rFoot: 0.044 * S,
        turntableH,
        turntableTopY,
        rTurntable: rBowlOuter * 0.86,
        bowlCenterZ,
        rBowlOuter,
        rBowlInner,
        bowlWall,
        bowlH,
        bowlTopY,
        bowlInnerFloorY: 0.032 * S,
        colCenterZ,
        colW,
        colD,
        colBotY: feetH + baseH - 0.02 * S,
        colTopY: headBotY + 0.04 * S,
        headBotY,
        headH,
        headTopY,
        headW: 0.48 * S,
        headRearZ: colCenterZ - colD * 0.5 - 0.015 * S,
        headFrontZ: bowlCenterZ + 0.14 * S,
        rHelix: Math.min(rBowlInner * 0.56, 0.145 * S),
        rHookTube: 0.019 * S,
        rBreaker: 0.014 * S,
        rGuard: rBowlOuter + 0.018 * S,
        rEstop: 0.028 * S,
        rDial: 0.026 * S
    });

    const matBody = makeMat('mat_mixer_body', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28,
        clearcoat: 0.35, clearcoatRoughness: 0.22, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mixer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
        color: '#D4DCE4', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteelSpin = makeMat('mat_mixer_steel_spin', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_mixer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDough = makeMat('mat_mixer_dough', 'cloth_accent', {
        color: '#F2D8A7', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matEstop = makeMat('mat_mixer_estop', 'secondary_trim', {
        color: '#D9303E', roughness: 0.32, metalness: 0.06
    });
    const matSafetyYellow = makeMat('mat_mixer_safety_yellow', 'secondary_trim', {
        color: '#F2B705', roughness: 0.42, metalness: 0.04
    });
    const matGlow = makeMat('mat_mixer_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matControlDecal = makeCanvasDecal('mat_mixer_control_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3C4656';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#0D131A';
        ctx2d.fillRect(28, 26, w - 56, 78);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(28, 26, w - 56, 78);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('12:45', w * 0.5, 66, w - 76);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('SPIRAL SPEED 1 / 2', w * 0.5, 136, w - 52);
        ctx2d.fillStyle = '#9BA7B6';
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.fillText('TIMER  ·  BOWL REV', w * 0.5, 174, w - 52);
        ctx2d.fillStyle = '#2E3644';
        ctx2d.fillRect(36, 202, w - 72, 22);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(40, 206, (w - 80) * 0.68, 14);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matTopBadge = makeCanvasDecal('mat_mixer_top_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.badgeBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARTISAN', w * 0.5, h * 0.42, w * 0.68);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('SPIRAL 80', w * 0.5, h * 0.62, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });

    const matBackPlate = makeCanvasDecal('mat_mixer_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#232830';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MODEL SP-80X', w * 0.5, h * 0.34, w - 40);
        ctx2d.fillStyle = '#9AA6B4';
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('400V 3PH · 50Hz', w * 0.5, h * 0.66, w - 40);
    }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_body) matByName.mat_mixer_body.color.set(p.body);
        if (matByName.mat_mixer_trim) matByName.mat_mixer_trim.color.set(p.trim);
        if (matByName.mat_mixer_brass) matByName.mat_mixer_brass.color.set(p.brass);
        if (matByName.mat_mixer_status_glow) {
            matByName.mat_mixer_status_glow.color.set(g);
            setDayEmissive(matByName.mat_mixer_status_glow, g, 0.30);
            setNightEmissive(matByName.mat_mixer_status_glow, g, 1.55);
        }
        if (matByName.mat_mixer_control_decal) {
            setDayEmissive(matByName.mat_mixer_control_decal, g, 0.22);
            setNightEmissive(matByName.mat_mixer_control_decal, g, 1.15);
        }
    });

    // ---- 1. Base Plinth, Leveling Feet & Rear Casters ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot, L.feetH * 0.48],
        [L.rFoot * 0.68, L.feetH * 0.62], [L.rFoot * 0.68, L.feetH + 0.015 * S], [0, L.feetH + 0.015 * S]
    ], lodSeg(12, 8));
    const footX = L.baseW * 0.38;
    const footZFront = L.baseCenterZ + L.baseD * 0.36;
    const footZRear = L.baseCenterZ - L.baseD * 0.36;
    for (const sx of [-1, 1]) {
        for (const [tag, fz] of [['f', footZFront], ['b', footZRear]]) {
            const foot = makeMesh(`mixer_foot_${sx > 0 ? 'l' : 'r'}_${tag}`, footGeo, matRubber);
            foot.position.set(sx * footX, 0, fz);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const basePlinth = markNamedPart(makeMesh(
        'mixer_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.042 * S, 2, L.smooth)),
        matBody
    ));
    basePlinth.position.set(0, L.feetH + L.baseH * 0.5, L.baseCenterZ);
    animGroup.add(basePlinth);

    const baseSkirt = makeMesh(
        'mixer_base_bumper_trim',
        makeRoundedBox(L.baseW + 0.022 * S, 0.048 * S, L.baseD + 0.022 * S, 0.016 * S, 2, 2.5),
        matTrim
    );
    baseSkirt.position.set(0, L.feetH + 0.042 * S, L.baseCenterZ);
    animGroup.add(baseSkirt);

    const casterWheelGeo = makeLatheProfile([
        [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.036 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(12, 8));
    casterWheelGeo.rotateZ(Math.PI * 0.5);
    const casterBracketGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`mixer_rear_caster_bracket_${sx > 0 ? 'l' : 'r'}`, casterBracketGeo, matTrim);
        bracket.position.set(sx * (L.baseW * 0.24), L.feetH + 0.012 * S, L.baseCenterZ - L.baseD * 0.44);
        const wheel = makeMesh(`mixer_rear_caster_wheel_${sx > 0 ? 'l' : 'r'}`, casterWheelGeo, matRubber);
        wheel.position.set(sx * (L.baseW * 0.24), 0.038 * S, L.baseCenterZ - L.baseD * 0.44);
        animGroup.add(bracket, wheel);
    }
    casterWheelGeo.dispose();
    casterBracketGeo.dispose();

    // ---- 2. Rear Vertical Motor Column & Back-3/4 Industrial Details ----
    const colH = L.colTopY - L.colBotY;
    const columnMesh = markNamedPart(makeMesh(
        'mixer_motor_column',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.045 * S, 2, L.smooth, 0.94)),
        matBody
    ));
    columnMesh.position.set(0, L.colBotY + colH * 0.5, L.colCenterZ);
    animGroup.add(columnMesh);

    const colCollar = makeMesh(
        'mixer_column_base_collar',
        makeRoundedBox(L.colW + 0.034 * S, 0.042 * S, L.colD + 0.034 * S, 0.014 * S, 2, 2.4),
        matTrim
    );
    colCollar.position.set(0, L.feetH + L.baseH + 0.012 * S, L.colCenterZ);
    animGroup.add(colCollar);

    const louverGeo = makeRecessedPanel(0.028 * S, 0.22 * S, 0.20 * S, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' });
    const leftVent = makeMesh('mixer_side_vent_r', louverGeo, matTrim);
    leftVent.position.set(-L.colW * 0.485, L.colBotY + colH * 0.48, L.colCenterZ);
    animGroup.add(leftVent);
    louverGeo.dispose();

    const ventSlatGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.15 * S, 0.004 * S, 1, 2.5);
    for (let v = 0; v < 4; v++) {
        const slat = makeMesh(`mixer_vent_slat_${v + 1}`, ventSlatGeo, matSteel);
        slat.position.set(-L.colW * 0.495, L.colBotY + colH * 0.48 - 0.06 * S + v * 0.04 * S, L.colCenterZ);
        animGroup.add(slat);
    }
    ventSlatGeo.dispose();

    const hatchW = L.colW * 0.68;
    const hatchH = colH * 0.52;
    const rearHatch = markNamedPart(makeMesh(
        'mixer_rear_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.030 * S, 0.010 * S, 1, 2.5)),
        matTrim
    ));
    rearHatch.position.set(0, L.colBotY + colH * 0.46, L.colCenterZ - L.colD * 0.49);
    animGroup.add(rearHatch);

    mountSurfaceDecal('mixer_rear_spec_plate', rearHatch, matBackPlate, [hatchW * 0.68, hatchH * 0.28], {
        face: '-z', offsetUV: [0, hatchH * 0.22], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const boltGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`mixer_hatch_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (hatchW * 0.40), L.colBotY + colH * 0.46 + sy * (hatchH * 0.38), L.colCenterZ - L.colD * 0.505);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const conduitPortGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.032 * S, 0.028 * S], [0.032 * S, 0.075 * S], [0, 0.075 * S]
    ], lodSeg(12, 8));
    conduitPortGeo.rotateX(-Math.PI * 0.5);
    const rearConduit = makeMesh('mixer_power_conduit', conduitPortGeo, matSteel);
    rearConduit.position.set(-L.colW * 0.24, L.feetH + L.baseH + 0.09 * S, L.colCenterZ - L.colD * 0.48);
    animGroup.add(rearConduit);
    conduitPortGeo.dispose();

    // ---- 3. Cantilevered Mixing Head & Top Cowling ----
    const headLen = L.headFrontZ - L.headRearZ;
    const headCenterZ = (L.headFrontZ + L.headRearZ) * 0.5;
    const headBody = markNamedPart(makeMesh(
        'mixer_drive_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, headLen, 0.052 * S, 2, L.smooth)),
        matBody
    ));
    headBody.position.set(0, L.headBotY + L.headH * 0.5, headCenterZ);
    animGroup.add(headBody);

    const noseGeo = makeLatheProfile([
        [0, 0], [L.headW * 0.46, 0], [L.headW * 0.48, L.headH * 0.16],
        [L.headW * 0.48, L.headH * 0.80], [L.headW * 0.40, L.headH * 0.96], [0, L.headH * 0.98]
    ], lodSeg(20, 12));
    const headNose = makeMesh('mixer_head_front_cap', noseGeo, matBody);
    headNose.position.set(0, L.headBotY + 0.004 * S, L.bowlCenterZ);
    animGroup.add(headNose);
    noseGeo.dispose();

    const cowlW = L.headW * 0.78;
    const cowlH = 0.058 * S;
    const cowlD = headLen * 0.76;
    const topCowl = markNamedPart(makeMesh(
        'mixer_top_motor_cowling',
        bakeConvexEdgeHighlight(makeRoundedBox(cowlW, cowlH, cowlD, 0.022 * S, 2, 2.35, 0.92)),
        matTrim
    ));
    topCowl.position.set(0, L.headTopY + cowlH * 0.36, headCenterZ - 0.02 * S);
    animGroup.add(topCowl);

    const ribGeo = makeRoundedBox(0.032 * S, 0.020 * S, cowlD * 0.74, 0.008 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`mixer_top_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matSteel);
        rib.position.set(sx * (cowlW * 0.32), L.headTopY + cowlH * 0.82, headCenterZ - 0.02 * S);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const badgeMedallionGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.016 * S], [0.064 * S, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(18, 12));
    const topMedallion = makeMesh('mixer_top_emblem_bezel', badgeMedallionGeo, matBrass);
    topMedallion.position.set(0, L.headTopY + cowlH * 0.72, L.bowlCenterZ - 0.06 * S);
    animGroup.add(topMedallion);
    badgeMedallionGeo.dispose();

    mountSurfaceDecal('mixer_top_emblem_decal', topMedallion, matTopBadge, [0.114 * S, 0.114 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'mixer_status_beacon_base',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.024 * S], [0.026 * S, 0.034 * S], [0, 0.034 * S]], lodSeg(12, 8)),
        matTrim
    );
    beaconBase.position.set(-cowlW * 0.34, L.headTopY + cowlH * 0.72, L.headRearZ + 0.14 * S);
    const beaconDome = makeMesh('mixer_status_beacon_lamp', new THREE.SphereGeometry(0.028 * S, lodSeg(12, 8), lodSeg(10, 6)), matGlow, false);
    beaconDome.position.set(-cowlW * 0.34, L.headTopY + cowlH * 0.72 + 0.044 * S, L.headRearZ + 0.14 * S);
    animGroup.add(beaconBase, beaconDome);

    const flourPortGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, 0.024 * S], [0.036 * S, 0.024 * S], [0.036 * S, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(12, 8));
    const flourPort = makeMesh('mixer_flour_intake_port', flourPortGeo, matSteel);
    flourPort.position.set(cowlW * 0.30, L.headTopY + cowlH * 0.72, L.headRearZ + 0.14 * S);
    animGroup.add(flourPort);
    flourPortGeo.dispose();

    // ---- 4. Side Tactile Control Console (+X Macro Asymmetry) ----
    const ctrlX = L.colW * 0.49;
    const ctrlY = L.colBotY + colH * 0.68;
    const ctrlZ = L.colCenterZ + 0.03 * S;
    const ctrlBox = markNamedPart(makeMesh(
        'mixer_control_console',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.072 * S, 0.30 * S, 0.24 * S, 0.022 * S, 0.016 * S, 0.010 * S, { upAxis: '+x' })),
        matTrim
    ));
    ctrlBox.position.set(ctrlX + 0.022 * S, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);

    mountSurfaceDecal('mixer_control_screen', ctrlBox, matControlDecal, [0.16 * S, 0.13 * S], {
        face: '+x', offsetUV: [0, 0.052 * S], insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const estopCollarGeo = makeLatheProfile([
        [0, 0], [L.rEstop * 1.18, 0], [L.rEstop * 1.18, 0.014 * S], [L.rEstop * 0.95, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(14, 8));
    estopCollarGeo.rotateZ(-Math.PI * 0.5);
    const estopCollar = makeMesh('mixer_estop_collar', estopCollarGeo, matSafetyYellow);
    estopCollar.position.set(ctrlX + 0.044 * S, ctrlY - 0.072 * S, ctrlZ + 0.052 * S);
    animGroup.add(estopCollar);
    estopCollarGeo.dispose();

    const estopCapGeo = makeLatheProfile([
        [0, 0], [L.rEstop * 0.55, 0], [L.rEstop * 0.55, 0.022 * S],
        [L.rEstop, 0.028 * S], [L.rEstop * 0.96, 0.046 * S], [L.rEstop * 0.50, 0.054 * S], [0, 0.056 * S]
    ], lodSeg(14, 8));
    estopCapGeo.rotateZ(-Math.PI * 0.5);
    const estopCap = markNamedPart(makeMesh('mixer_estop_button', estopCapGeo, matEstop));
    estopCap.position.set(ctrlX + 0.048 * S, ctrlY - 0.072 * S, ctrlZ + 0.052 * S);
    animGroup.add(estopCap);
    estopCapGeo.dispose();

    const dialGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.018 * S], [L.rDial * 0.82, 0.034 * S], [0, 0.036 * S]
    ], lodSeg(14, 8));
    dialGeo.rotateZ(-Math.PI * 0.5);
    const timerDial = markNamedPart(makeMesh('mixer_timer_dial', dialGeo, matBrass));
    timerDial.position.set(ctrlX + 0.046 * S, ctrlY - 0.072 * S, ctrlZ - 0.048 * S);
    animGroup.add(timerDial);
    dialGeo.dispose();

    const startBtnGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0.014 * S, 0.026 * S], [0, 0.026 * S]
    ], lodSeg(12, 8));
    startBtnGeo.rotateZ(-Math.PI * 0.5);
    const startBtn = makeMesh('mixer_start_button', startBtnGeo, matGlow, false);
    startBtn.position.set(ctrlX + 0.046 * S, ctrlY - 0.022 * S, ctrlZ - 0.048 * S);
    animGroup.add(startBtn);
    startBtnGeo.dispose();

    // ---- 5. Counter-Rotating Stainless Mixing Bowl (ring_outer_pivot) ----
    const deckRingGeo = makeLatheProfile([
        [0, 0], [L.rTurntable + 0.028 * S, 0], [L.rTurntable + 0.028 * S, L.turntableH * 0.72],
        [L.rTurntable, L.turntableH], [0, L.turntableH]
    ], lodSeg(24, 14));
    const bowlDeck = makeMesh('mixer_bowl_turntable_deck', deckRingGeo, matTrim);
    bowlDeck.position.set(0, L.feetH + L.baseH - 0.008 * S, L.bowlCenterZ);
    animGroup.add(bowlDeck);
    deckRingGeo.dispose();

    const bowlPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.turntableTopY - 0.006 * S, L.bowlCenterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const bowlProfile = [
        [0, 0],
        [L.rBowlOuter * 0.78, 0],
        [L.rBowlOuter * 0.94, L.bowlH * 0.14],
        [L.rBowlOuter, L.bowlH * 0.34],
        [L.rBowlOuter, L.bowlH - 0.022 * S],
        [L.rBowlOuter + 0.016 * S, L.bowlH - 0.008 * S],
        [L.rBowlOuter + 0.012 * S, L.bowlH + 0.006 * S],
        [L.rBowlInner + 0.004 * S, L.bowlH + 0.006 * S],
        [L.rBowlInner, L.bowlH - 0.012 * S],
        [L.rBowlInner, L.bowlH * 0.30],
        [L.rBowlInner * 0.88, L.bowlH * 0.12],
        [L.rBowlInner * 0.68, L.bowlInnerFloorY],
        [0, L.bowlInnerFloorY]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(28, 16));
    bowlPivot.add(markNamedPart(makeMesh('mixer_stainless_bowl', bowlGeo, matSteelSpin)));
    bowlGeo.dispose();

    const bowlBandGeo = new THREE.TorusGeometry(L.rBowlOuter + 0.005 * S, 0.009 * S, lodSeg(8, 6), lodSeg(24, 14));
    bowlBandGeo.rotateX(Math.PI * 0.5);
    const bowlBand = makeMesh('mixer_bowl_drive_band', bowlBandGeo, matBrass);
    bowlBand.position.set(0, L.bowlH * 0.26, 0);
    bowlPivot.add(bowlBand);
    bowlBandGeo.dispose();

    if (hasDoughBatch) {
        const rDough = L.rBowlInner * 0.74;
        const doughMain = markNamedPart(makeMesh(
            'mixer_dough_mound_main',
            makeSmoothBlob(rDough, { wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8), amp: 0.09, freq: 2.6, scaleX: 1.0, scaleY: 0.52, scaleZ: 0.96, seed: 17 }),
            matDough
        ));
        doughMain.position.set(0.012 * S, L.bowlInnerFloorY + rDough * 0.44, 0.008 * S);
        bowlPivot.add(doughMain);

        const doughFold = makeMesh(
            'mixer_dough_mound_fold',
            makeSmoothBlob(rDough * 0.62, { wSeg: lodSeg(14, 8), hSeg: lodSeg(10, 6), amp: 0.10, freq: 3.1, scaleX: 1.08, scaleY: 0.56, scaleZ: 0.84, seed: 41 }),
            matDough
        );
        doughFold.position.set(-rDough * 0.24, L.bowlInnerFloorY + rDough * 0.62, rDough * 0.16);
        doughFold.rotation.y = 0.55;
        bowlPivot.add(doughFold);
    }

    // ---- 6. Helical Spiral Dough Hook (rotor_pivot) & Static Breaker Bar ----
    const driveCollarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.036 * S], [0.072 * S, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(16, 10));
    const driveCollar = makeMesh('mixer_head_drive_collar', driveCollarGeo, matSteel);
    driveCollar.position.set(0, L.headBotY - 0.036 * S, L.bowlCenterZ);
    animGroup.add(driveCollar);
    driveCollarGeo.dispose();

    const hookDropH = (L.headBotY - 0.024 * S) - (L.turntableTopY + L.bowlInnerFloorY + 0.042 * S);
    const breakerGeo = makeRoundedBox(L.rBreaker * 1.4, hookDropH * 0.86, L.rBreaker * 2.2, 0.006 * S, 1, 2.3);
    const breakerBar = markNamedPart(makeMesh('mixer_dough_breaker_bar', breakerGeo, matSteel));
    breakerBar.position.set(0, L.headBotY - 0.024 * S - hookDropH * 0.43, L.bowlCenterZ);
    animGroup.add(breakerBar);
    breakerGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.headBotY - 0.024 * S, L.bowlCenterZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubCapGeo = makeLatheProfile([
        [0, -0.028 * S], [0.064 * S, -0.028 * S], [0.064 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(14, 8));
    rotorPivot.add(makeMesh('mixer_spiral_drive_hub', hubCapGeo, matBrass));
    hubCapGeo.dispose();

    const helixPts = [];
    const helixRadii = [];
    const helixSteps = 18;
    const totalTurns = 1.35;
    for (let i = 0; i <= helixSteps; i++) {
        const t = i / helixSteps;
        const ang = t * Math.PI * 2 * totalTurns;
        const rRad = t < 0.16
            ? 0.036 * S + (L.rHelix - 0.036 * S) * (t / 0.16)
            : L.rHelix * (1.0 - 0.16 * Math.pow(t, 1.8));
        const yVal = -0.012 * S - t * hookDropH;
        helixPts.push([Math.cos(ang) * rRad, yVal, Math.sin(ang) * rRad]);
        helixRadii.push(L.rHookTube * (1.05 - 0.22 * t));
    }
    const spiralHookGeo = makeTaperedTube(helixPts, helixRadii, lodSeg(26, 14), lodSeg(10, 6), { capEnds: true });
    rotorPivot.add(markNamedPart(makeMesh('mixer_spiral_dough_hook', spiralHookGeo, matSteelSpin)));
    spiralHookGeo.dispose();

    // ---- 7. Hinged Stainless Safety Bowl Guard (guard_pivot) ----
    if (hasSafetyGuard) {
        const guardHingeZ = L.bowlCenterZ - L.rGuard + 0.012 * S;
        const guardHingeY = L.bowlTopY + 0.042 * S;
        const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, guardHingeY, guardHingeZ], {
            role: 'safety_guard_hinge', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-75, 0] }, defaultOpenRatio: 0
        }));

        const hingeKnuckleGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const knuckle = makeMesh(`mixer_guard_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
            knuckle.position.set(sx * 0.11 * S, L.headBotY - 0.018 * S, guardHingeZ - 0.012 * S);
            animGroup.add(knuckle);
        }
        hingeKnuckleGeo.dispose();

        const ringOffsetZ = L.rGuard - 0.012 * S;
        const guardRingGeo = new THREE.TorusGeometry(L.rGuard, 0.010 * S, lodSeg(8, 6), lodSeg(26, 14));
        guardRingGeo.rotateX(Math.PI * 0.5);
        const guardRing = markNamedPart(makeMesh('mixer_safety_guard_ring', guardRingGeo, matSteel));
        guardRing.position.set(0, -0.014 * S, ringOffsetZ);
        guardPivot.add(guardRing);
        guardRingGeo.dispose();

        const upperRingGeo = new THREE.TorusGeometry(L.rGuard * 0.90, 0.008 * S, lodSeg(8, 6), lodSeg(24, 14));
        upperRingGeo.rotateX(Math.PI * 0.5);
        const upperRing = makeMesh('mixer_safety_guard_upper_ring', upperRingGeo, matSteel);
        upperRing.position.set(0, 0.034 * S, ringOffsetZ);
        guardPivot.add(upperRing);
        upperRingGeo.dispose();

        const barAngles = [-0.72, -0.36, 0, 0.36, 0.72];
        for (let b = 0; b < barAngles.length; b++) {
            const a = barAngles[b];
            const sinA = Math.sin(a);
            const cosA = Math.cos(a);
            const xEnd = sinA * L.rGuard;
            const zFront = ringOffsetZ + cosA * L.rGuard;
            const zRear = ringOffsetZ - cosA * L.rGuard * 0.72;
            const barPts = [
                [xEnd * 0.72, 0.032 * S, zRear],
                [xEnd * 0.88, 0.036 * S, ringOffsetZ + cosA * L.rGuard * 0.45],
                [xEnd, -0.014 * S, zFront]
            ];
            const barGeo = makeTaperedTube(barPts, 0.0065 * S, lodSeg(10, 6), lodSeg(6, 5), { capEnds: true });
            guardPivot.add(makeMesh(`mixer_guard_bar_${b + 1}`, barGeo, matSteel));
            barGeo.dispose();
        }

        const handlePts = [
            [-0.075 * S, -0.012 * S, ringOffsetZ + L.rGuard - 0.005 * S],
            [-0.055 * S, 0.012 * S, ringOffsetZ + L.rGuard + 0.042 * S],
            [0.055 * S, 0.012 * S, ringOffsetZ + L.rGuard + 0.042 * S],
            [0.075 * S, -0.012 * S, ringOffsetZ + L.rGuard - 0.005 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.011 * S, lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
        guardPivot.add(markNamedPart(makeMesh('mixer_safety_guard_handle', handleGeo, matTrim)));
        handleGeo.dispose();
    }

    // ---- 8. Standard Sockets & Colliders ----
    addSocket('port_a', animGroup, [-L.colW * 0.24, L.feetH + L.baseH + 0.09 * S, L.colCenterZ - L.colD * 0.56], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [cowlW * 0.30, L.headTopY + cowlH * 0.72 + 0.056 * S, L.headRearZ + 0.14 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', bowlPivot, [0, L.bowlInnerFloorY + 0.06 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([basePlinth, columnMesh, rearHatch], { name: 'col_mixer_base_column', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([headBody, topCowl, bowlPivot], { name: 'col_mixer_bowl_head', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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