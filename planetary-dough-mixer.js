// Asset: planetary_dough_mixer | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Commercial floor-standing planetary dough mixer with concentric rotary beater, bowl-lift cradle, and rotary safety cage.
// Rig: rotary_mechanism (rotor_pivot + bowl_lift_pivot + lever_pivot + crank_pivot + guard_pivot).

export const meta = {
    id: 'planetary_dough_mixer',
    name: 'Planetary Dough Mixer',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'bowl_lift', 'pipe_ports'],
    sceneTags: ['mixer', 'bakery', 'dough', 'planetary', 'factory', 'machinery', 'industrial', 'kitchen'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bakery_cream', options: ['bakery_cream', 'industrial_red', 'steel_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        attachmentType: { type: 'select', group: 'structure', default: 'spiral_hook', options: ['spiral_hook', 'paddle_beater', 'wire_whisk'] },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Cream Spiral', values: { colorway: 'bakery_cream', accentColor: '', bowlSize: 1.0, attachmentType: 'spiral_hook', hasSafetyCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Whisk Unit', values: { colorway: 'steel_blue', accentColor: '', bowlSize: 0.85, attachmentType: 'wire_whisk', hasSafetyCage: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 60Qt Red Spiral', values: { colorway: 'industrial_red', accentColor: '', bowlSize: 1.15, attachmentType: 'spiral_hook', hasSafetyCage: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Bakery', values: { colorway: 'steel_blue', accentColor: '#00E5FF', bowlSize: 1.0, attachmentType: 'paddle_beater', hasSafetyCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Bowl Paddle', values: { colorway: 'industrial_red', accentColor: '#FF9E2C', bowlSize: 1.05, attachmentType: 'paddle_beater', hasSafetyCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['deck_baking_oven', 'dough_sheeter_roller', 'stainless_prep_table', 'industrial_flour_silo'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeRecessedPanel, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bakery_cream', 'industrial_red', 'steel_blue'], 'bakery_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlSize = clamp(options.bowlSize, 0.85, 1.15, 1.0);
    const attachmentType = pick(options.attachmentType, ['spiral_hook', 'paddle_beater', 'wire_whisk'], 'spiral_hook');
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bowlSize, attachmentType, hasSafetyCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bakery_cream: { body: '#EDE4D3', cast: '#3E4550', trim: '#D4A24C', steel: '#C8D2DC', dough: '#F5E1B9', glow: '#FF9E2C' },
        industrial_red: { body: '#C4383E', cast: '#343A44', trim: '#D4A24C', steel: '#C4CED8', dough: '#F2DCAC', glow: '#00E5FF' },
        steel_blue: { body: '#4A6B8A', cast: '#2E3540', trim: '#C99A49', steel: '#CFD8E2', dough: '#F5E4C3', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.bakery_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.044 * S;
    const baseY = footH - 0.008 * S;
    const baseH = 0.13 * S;
    const baseTopY = baseY + baseH;
    const colH = 0.96 * S;
    const colTopY = baseTopY + colH - 0.02 * S;
    const headH = 0.30 * S;
    const headCenterY = colTopY + 0.06 * S;
    const headBotY = headCenterY - headH * 0.5;
    const rBowl = 0.235 * S * bowlSize;
    const bowlH = 0.37 * S * (0.90 + 0.10 * bowlSize);
    const bowlTopY = headBotY - 0.085 * S;
    const bowlBotY = bowlTopY - bowlH;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        footH,
        rFoot: 0.052 * S,
        baseW: 0.70 * S,
        baseH,
        baseD: 0.88 * S,
        baseY,
        baseTopY,
        colW: 0.34 * S,
        colH,
        colD: 0.32 * S,
        colZ: -0.24 * S,
        colTopY,
        headW: 0.42 * S,
        headH,
        headD: 0.74 * S,
        headZ: -0.03 * S,
        headCenterY,
        headBotY,
        bowlZ: 0.15 * S,
        rBowl,
        bowlH,
        bowlTopY,
        bowlBotY,
        rBeater: rBowl * 0.54,
        rCage: rBowl + 0.026 * S,
        yokePivotY: bowlBotY + bowlH * 0.48,
        yokePivotZ: -0.24 * S + 0.16 * S + 0.02 * S,
        ptoY: headCenterY - 0.02 * S,
        ptoZ: -0.03 * S + 0.37 * S + 0.08 * S,
        conduitY: baseTopY + 0.24 * S,
        conduitZ: -0.24 * S - 0.16 * S - 0.10 * S
    });

    const matBody = makeMat('mat_mixer_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.12, hdrMetalness: 0.22,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.22, microKind: 'panel_lines'
    });
    const matCast = makeMat('mat_mixer_cast', 'secondary_trim', {
        color: pal.cast, roughness: 0.46, metalness: 0.36, hdrMetalness: 0.68, microKind: 'metal'
    });
    const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteelRotary = makeMat('mat_mixer_steel_rotary', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_mixer_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCrank = makeMat('mat_mixer_crank', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matDough = makeMat('mat_mixer_dough', 'organic_skin', {
        color: pal.dough, roughness: 0.78, metalness: 0.0, microKind: 'cork'
    });
    const matRedBtn = makeMat('mat_mixer_red_btn', 'cloth_accent', {
        color: '#D9383A', roughness: 0.32, metalness: 0.06
    });
    const matGreenBtn = makeMat('mat_mixer_green_btn', 'cloth_accent', {
        color: '#2E9E53', roughness: 0.32, metalness: 0.06
    });
    const matGlow = makeMat('mat_mixer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_mixer_rpm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6EEF5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 6; i++) {
            const a = Math.PI * 0.75 + (i / 6) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 5 ? '#FF4D4D' : '#D4E0EA';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#C8D6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.45);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matControlDecal = makeCanvasDecal('mat_mixer_control_panel', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#4B5668';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#0D131A';
        ctx2d.fillRect(28, 28, w - 56, h * 0.42);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('12:30', w * 0.5, h * 0.34, w - 76);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('GEAR 1-2-3', w * 0.5, h * 0.72, w - 64);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(36, h * 0.80, w - 72, 12);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matSpecPlaque = makeCanvasDecal('mat_mixer_spec_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E6EEF5';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PM-60 MIXER', w * 0.5, h * 0.38, w - 48);
        ctx2d.fillStyle = '#A8B6C6';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('400V 3PH 2.2KW', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 128, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bakery_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_body) matByName.mat_mixer_body.color.set(p.body);
        if (matByName.mat_mixer_cast) matByName.mat_mixer_cast.color.set(p.cast);
        if (matByName.mat_mixer_brass) matByName.mat_mixer_brass.color.set(p.trim);
        if (matByName.mat_mixer_steel) matByName.mat_mixer_steel.color.set(p.steel);
        if (matByName.mat_mixer_steel_rotary) matByName.mat_mixer_steel_rotary.color.set(p.steel);
        if (matByName.mat_mixer_dough) matByName.mat_mixer_dough.color.set(p.dough);
        if (matByName.mat_mixer_beacon) {
            matByName.mat_mixer_beacon.color.set(g);
            setDayEmissive(matByName.mat_mixer_beacon, g, 0.30);
            setNightEmissive(matByName.mat_mixer_beacon, g, 1.55);
        }
        if (matByName.mat_mixer_rpm_gauge) {
            setDayEmissive(matByName.mat_mixer_rpm_gauge, g, 0.22);
            setNightEmissive(matByName.mat_mixer_rpm_gauge, g, 1.15);
        }
        if (matByName.mat_mixer_control_panel) {
            setDayEmissive(matByName.mat_mixer_control_panel, g, 0.20);
            setNightEmissive(matByName.mat_mixer_control_panel, g, 1.10);
        }
    });

    // 1. Heavy Cast-Iron Pedestal Base + 4 Rubber Leveling Feet
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55],
        [L.rFoot * 0.72, L.footH], [0, L.footH]
    ], 12);
    for (const [fi, [fx, fz]] of [[-0.27, -0.35], [0.27, -0.35], [-0.27, 0.31], [0.27, 0.31]].entries()) {
        const foot = makeMesh(`mixer_rubber_foot_${fi + 1}`, footGeo, matRubber);
        foot.position.set(fx * S, 0, fz * S);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const basePlinth = markNamedPart(makeMesh(
        'mixer_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth, 0.94)),
        matCast
    ));
    basePlinth.position.set(0, L.baseY + L.baseH * 0.5, -0.02 * S);
    animGroup.add(basePlinth);

    const dripTray = makeMesh(
        'mixer_drip_tray',
        makeRoundedBox(L.baseW * 0.74, 0.026 * S, 0.42 * S, 0.012 * S, 2, L.smooth),
        matSteel
    );
    dripTray.position.set(0, L.baseTopY + 0.008 * S, 0.14 * S);
    animGroup.add(dripTray);

    // 2. Vertical C-Frame Column Spine + Guide Rails + Rear Cooling & Conduit Details
    const columnMesh = markNamedPart(makeMesh(
        'mixer_column_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.042 * S, 2, L.smooth, 0.90)),
        matBody
    ));
    columnMesh.position.set(0, L.baseTopY + L.colH * 0.5 - 0.02 * S, L.colZ);
    animGroup.add(columnMesh);

    const colFootCollar = makeMesh(
        'mixer_column_collar',
        makeRoundedBox(L.colW + 0.06 * S, 0.07 * S, L.colD + 0.06 * S, 0.022 * S, 2, L.smooth),
        matCast
    );
    colFootCollar.position.set(0, L.baseTopY + 0.025 * S, L.colZ);
    animGroup.add(colFootCollar);

    const railGeo = makeRoundedBox(0.036 * S, L.colH * 0.72, 0.032 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`mixer_guide_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sgn * 0.095 * S, L.baseTopY + L.colH * 0.46, L.colZ + L.colD * 0.5 + 0.004 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const finGeo = makeRoundedBox(L.colW * 0.68, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mixer_rear_fin_${f + 1}`, finGeo, matCast);
        fin.position.set(0, L.baseTopY + 0.54 * S + f * 0.075 * S, L.colZ - L.colD * 0.5 - 0.006 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPlate = makeMesh(
        'mixer_rear_access_plate',
        makeRoundedBox(L.colW * 0.74, 0.24 * S, 0.032 * S, 0.010 * S, 1, 2.5),
        matCast
    );
    rearPlate.position.set(0, L.baseTopY + 0.26 * S, L.colZ - L.colD * 0.5 - 0.006 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('mixer_spec_plaque_decal', rearPlate, matSpecPlaque, [0.19 * S, 0.095 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const conduitBox = makeMesh(
        'mixer_rear_conduit_box',
        makeRoundedBox(0.11 * S, 0.11 * S, 0.08 * S, 0.014 * S, 1, 2.5),
        matCast
    );
    conduitBox.position.set(0.08 * S, L.conduitY - 0.08 * S, L.colZ - L.colD * 0.5 - 0.035 * S);
    animGroup.add(conduitBox);

    const glandGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.03 * S], [0.022 * S, 0.03 * S],
        [0.022 * S, 0.065 * S], [0, 0.065 * S]
    ], 10);
    glandGeo.rotateX(-Math.PI * 0.5);
    const conduitGland = makeMesh('mixer_rear_conduit_gland', glandGeo, matBrass);
    conduitGland.position.set(0.08 * S, L.conduitY - 0.08 * S, L.colZ - L.colD * 0.5 - 0.068 * S);
    animGroup.add(conduitGland);
    glandGeo.dispose();

    // 3. Cantilevered Planetary Gearbox Head + PTO Hub + Dial Gauge + Status Beacon
    const gearboxHead = markNamedPart(makeMesh(
        'mixer_gearbox_head',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.065 * S, 2, L.smooth, 0.92)),
        matBody
    ));
    gearboxHead.position.set(0, L.headCenterY, L.headZ);
    animGroup.add(gearboxHead);

    const headTopCap = makeMesh(
        'mixer_head_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.80, 0.048 * S, L.headD * 0.78, 0.018 * S, 2, L.smooth)),
        matCast
    );
    headTopCap.position.set(0, L.headCenterY + L.headH * 0.5 + 0.014 * S, L.headZ - 0.02 * S);
    animGroup.add(headTopCap);

    const hexBoltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 6);
    for (const [bi, [bx, bz]] of [[-0.13, -0.22], [0.13, -0.22], [-0.13, 0.0], [0.13, 0.0], [-0.13, 0.18], [0.13, 0.18]].entries()) {
        const bolt = makeMesh(`mixer_head_bolt_${bi + 1}`, hexBoltGeo, matBrass);
        bolt.position.set(bx * S, L.headCenterY + L.headH * 0.5 + 0.032 * S, L.headZ - 0.02 * S + bz * S);
        animGroup.add(bolt);
    }
    hexBoltGeo.dispose();

    // Front PTO Auxiliary Attachment Hub (+Z nose)
    const ptoGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.03 * S], [0.056 * S, 0.03 * S],
        [0.056 * S, 0.085 * S], [0.042 * S, 0.085 * S], [0, 0.085 * S]
    ], 14);
    ptoGeo.rotateX(Math.PI * 0.5);
    const ptoHub = markNamedPart(makeMesh('mixer_pto_hub', ptoGeo, matSteel));
    ptoHub.position.set(0, L.ptoY, L.headZ + L.headD * 0.5 - 0.015 * S);
    animGroup.add(ptoHub);
    ptoGeo.dispose();

    const thumbScrew = makeMesh(
        'mixer_pto_thumbscrew',
        makeRoundedBox(0.058 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matBrass
    );
    thumbScrew.position.set(0.058 * S, L.ptoY, L.headZ + L.headD * 0.5 + 0.032 * S);
    animGroup.add(thumbScrew);

    // Circular RPM Gauge on Left Flank of Gearbox Head (+X)
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.036 * S], [0.068 * S, 0.042 * S], [0, 0.042 * S]
    ], 18);
    gaugeBodyGeo.rotateZ(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('mixer_gauge_housing', gaugeBodyGeo, matBrass);
    gaugeHousing.position.set(L.headW * 0.5 - 0.012 * S, L.headCenterY + 0.015 * S, L.headZ + 0.14 * S);
    animGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('mixer_rpm_gauge_decal', gaugeHousing, matGauge, [0.118 * S, 0.118 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Asymmetric Status Beacon on Top-Right of Gearbox Head
    const beaconBase = makeMesh(
        'mixer_beacon_base',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.035 * S], [0.038 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matCast
    );
    beaconBase.position.set(-0.11 * S, L.headCenterY + L.headH * 0.5 + 0.032 * S, L.headZ - 0.24 * S);
    const beaconDome = makeMesh('mixer_status_beacon', new THREE.SphereGeometry(0.042 * S, 12, 10), matGlow, false);
    beaconDome.position.set(-0.11 * S, L.headCenterY + L.headH * 0.5 + 0.095 * S, L.headZ - 0.24 * S);
    animGroup.add(beaconBase, beaconDome);

    // 4. Right-Side Control Console (+X) with Recessed Display + Start/Stop Buttons
    const ctrlBox = markNamedPart(makeMesh(
        'mixer_control_box',
        makeRecessedPanel(0.14 * S, 0.24 * S, 0.10 * S, 0.016 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }),
        matCast
    ));
    ctrlBox.position.set(L.colW * 0.5 + 0.062 * S, L.baseTopY + 0.66 * S, L.colZ + 0.05 * S);
    animGroup.add(ctrlBox);

    mountSurfaceDecal('mixer_control_panel_decal', ctrlBox, matControlDecal, [0.102 * S, 0.102 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.016 * S, offsetUV: [0, 0.045 * S], surfaceOffset: 0.004 * S, parent: animGroup
    });

    const btnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 12);
    btnGeo.rotateX(Math.PI * 0.5);
    const startBtn = makeMesh('mixer_start_btn', btnGeo, matGreenBtn);
    startBtn.position.set(L.colW * 0.5 + 0.034 * S, L.baseTopY + 0.595 * S, L.colZ + 0.095 * S);
    const estopBtn = makeMesh('mixer_estop_btn', btnGeo, matRedBtn);
    estopBtn.position.set(L.colW * 0.5 + 0.090 * S, L.baseTopY + 0.595 * S, L.colZ + 0.095 * S);
    animGroup.add(startBtn, estopBtn);
    btnGeo.dispose();

    // 5. Speed Gear Lever (-X Side) & Bowl-Lift Handwheel Crank (+X Lower Side)
    const speedGate = makeMesh(
        'mixer_speed_gate',
        makeRoundedBox(0.032 * S, 0.17 * S, 0.11 * S, 0.008 * S, 1, 2.5),
        matCast
    );
    speedGate.position.set(-L.headW * 0.5 - 0.006 * S, L.headCenterY - 0.01 * S, L.headZ - 0.08 * S);
    animGroup.add(speedGate);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.headW * 0.5 - 0.018 * S, L.headCenterY - 0.01 * S, L.headZ - 0.08 * S], {
        role: 'speed_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-0.28, 0, 0] });
    const leverArm = makeStrutBetween('mixer_speed_lever_arm', [0, 0, 0], [-0.045 * S, 0.14 * S, 0], 0.012 * S, matSteel, { parent: leverOffset });
    const leverKnob = makeMesh('mixer_speed_lever_knob', new THREE.SphereGeometry(0.028 * S, 12, 10), matRedBtn);
    leverKnob.position.set(-0.045 * S, 0.145 * S, 0);
    leverOffset.add(leverKnob);

    const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.colW * 0.5 + 0.015 * S, L.yokePivotY, L.colZ + 0.02 * S], {
        role: 'lift_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const crankHubGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.045 * S], [0, 0.045 * S]], 12);
    crankHubGeo.rotateZ(-Math.PI * 0.5);
    crankPivot.add(makeMesh('mixer_crank_hub', crankHubGeo, matCrank));
    crankHubGeo.dispose();
    const crankRimGeo = new THREE.TorusGeometry(0.095 * S, 0.013 * S, 8, 18);
    crankRimGeo.rotateY(Math.PI * 0.5);
    const crankRim = makeMesh('mixer_crank_rim', crankRimGeo, matCrank);
    crankRim.position.set(0.042 * S, 0, 0);
    crankPivot.add(crankRim);
    crankRimGeo.dispose();
    const crankSpoke = makeMesh('mixer_crank_spoke', makeRoundedBox(0.018 * S, 0.18 * S, 0.022 * S, 0.005 * S, 1, 2.5), matCrank);
    crankSpoke.position.set(0.042 * S, 0, 0);
    crankPivot.add(crankSpoke);
    const crankGripGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, 0.07 * S], [0, 0.07 * S]], 10);
    crankGripGeo.rotateZ(-Math.PI * 0.5);
    const crankGrip = makeMesh('mixer_crank_grip', crankGripGeo, matRubber);
    crankGrip.position.set(0.045 * S, 0.088 * S, 0);
    crankPivot.add(crankGrip);
    crankGripGeo.dispose();

    // 6. Bowl-Lift Prismatic Cradle + Stainless Mixing Bowl + Kneaded Dough Batch
    const bowlLiftPivot = markNamedPart(mountPivotAtLocal('bowl_lift_pivot', animGroup, [0, L.yokePivotY, L.yokePivotZ], {
        role: 'bowl_lift', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [-0.14 * S, 0.04 * S] }, defaultOpenRatio: 0
    }));

    const bowlLocalZ = L.bowlZ - L.yokePivotZ;
    const bowlBotLocalY = L.bowlBotY - L.yokePivotY;

    const yokeSlideBlock = makeMesh(
        'mixer_yoke_carriage',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.18 * S, 0.09 * S, 0.018 * S, 2, L.smooth)),
        matCast
    );
    yokeSlideBlock.position.set(0, 0, -0.02 * S);
    bowlLiftPivot.add(yokeSlideBlock);

    for (const sgn of [-1, 1]) {
        const armPts = [
            [sgn * 0.11 * S, 0, 0.01 * S],
            [sgn * (L.rBowl + 0.028 * S), 0, bowlLocalZ * 0.52],
            [sgn * (L.rBowl + 0.022 * S), 0, bowlLocalZ]
        ];
        const armMesh = makeMesh(`mixer_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(armPts, [0.028 * S, 0.024 * S, 0.022 * S], 14, 10, { profile: 'rect', aspect: 1.3 }), matCast);
        bowlLiftPivot.add(armMesh);

        const clampPin = makeMesh(`mixer_bowl_clamp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.048 * S, 0.048 * S, 0.010 * S, 1, 2.5), matBrass);
        clampPin.position.set(sgn * (L.rBowl + 0.024 * S), 0.022 * S, bowlLocalZ);
        bowlLiftPivot.add(clampPin);
    }

    // Hollow Double-Walled Stainless Steel Mixing Bowl (watertight closed lathe)
    const wallT = 0.014 * S;
    const bowlPts = [
        [0, 0],
        [L.rBowl * 0.62, 0],
        [L.rBowl * 0.78, L.bowlH * 0.16],
        [L.rBowl * 0.94, L.bowlH * 0.58],
        [L.rBowl, L.bowlH * 0.94],
        [L.rBowl + 0.016 * S, L.bowlH * 0.98],
        [L.rBowl + 0.012 * S, L.bowlH],
        [L.rBowl - wallT, L.bowlH],
        [L.rBowl - wallT, L.bowlH * 0.92],
        [L.rBowl * 0.94 - wallT, L.bowlH * 0.58],
        [L.rBowl * 0.78 - wallT, L.bowlH * 0.18],
        [L.rBowl * 0.60 - wallT, wallT * 1.4],
        [0, wallT * 1.4]
    ];
    const bowlMesh = markNamedPart(makeMesh('mixer_stainless_bowl', makeLatheProfile(bowlPts, 28), matSteel));
    bowlMesh.position.set(0, bowlBotLocalY, bowlLocalZ);
    bowlLiftPivot.add(bowlMesh);

    for (const sgn of [-1, 1]) {
        const handlePts = [
            [sgn * (L.rBowl * 0.96), bowlBotLocalY + L.bowlH * 0.76, bowlLocalZ - 0.048 * S],
            [sgn * (L.rBowl + 0.055 * S), bowlBotLocalY + L.bowlH * 0.76, bowlLocalZ - 0.036 * S],
            [sgn * (L.rBowl + 0.055 * S), bowlBotLocalY + L.bowlH * 0.76, bowlLocalZ + 0.036 * S],
            [sgn * (L.rBowl * 0.96), bowlBotLocalY + L.bowlH * 0.76, bowlLocalZ + 0.048 * S]
        ];
        const handleMesh = makeMesh(`mixer_bowl_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(handlePts, 0.013 * S, 12, 8), matSteel);
        bowlLiftPivot.add(handleMesh);
    }

    // Kneaded Dough Mound nestled inside the mixing bowl
    const doughMesh = markNamedPart(makeMesh(
        'mixer_dough_batch',
        makeSmoothBlob(L.rBowl * 0.64, { wSeg: 14, hSeg: 10, amp: 0.075, freq: 2.6, scaleX: 1.0, scaleY: 0.56, scaleZ: 1.0, seed: 17 }),
        matDough
    ));
    doughMesh.position.set(0, bowlBotLocalY + L.rBowl * 0.35 + wallT, bowlLocalZ);
    bowlLiftPivot.add(doughMesh);

    // 7. Concentric Planetary Rotary Head & Swappable Beater Attachment (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.headBotY + 0.012 * S, L.bowlZ], {
        role: 'planetary_rotor', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const carrierGeo = makeLatheProfile([
        [0, -0.058 * S], [0.115 * S, -0.058 * S], [0.128 * S, -0.042 * S],
        [0.128 * S, 0.012 * S], [0, 0.012 * S]
    ], 22);
    rotorPivot.add(markNamedPart(makeMesh('mixer_planetary_disc', carrierGeo, matSteelRotary)));
    carrierGeo.dispose();

    const beaterDrop = (L.headBotY - L.bowlBotY) - 0.068 * S;
    const spindleGeo = makeLatheProfile([
        [0, -0.14 * S], [0.022 * S, -0.14 * S], [0.028 * S, -0.095 * S],
        [0.028 * S, -0.052 * S], [0, -0.052 * S]
    ], 14);
    rotorPivot.add(makeMesh('mixer_beater_spindle', spindleGeo, matSteelRotary));
    spindleGeo.dispose();

    if (attachmentType === 'spiral_hook') {
        for (const [si, phase] of [0, Math.PI].entries()) {
            const pts = [];
            for (let k = 0; k <= 10; k++) {
                const t = k / 10;
                const ang = phase + t * Math.PI * 1.65;
                const rad = L.rBeater * Math.sin(t * Math.PI) * 0.86;
                const y = -0.125 * S - t * (beaterDrop - 0.125 * S);
                pts.push([Math.cos(ang) * rad, y, Math.sin(ang) * rad]);
            }
            const hookMesh = makeMesh(
                `mixer_spiral_hook_${si + 1}`,
                makeTaperedTube(pts, [0.016 * S, 0.015 * S, 0.013 * S], 20, 8),
                matSteelRotary
            );
            rotorPivot.add(hookMesh);
        }
    } else if (attachmentType === 'paddle_beater') {
        const hPad = beaterDrop - 0.12 * S;
        const wPad = L.rBeater * 1.55;
        const outerPts = [
            [-0.026 * S, 0], [0.026 * S, 0], [wPad * 0.5, -hPad * 0.35],
            [wPad * 0.38, -hPad * 0.88], [0, -hPad],
            [-wPad * 0.38, -hPad * 0.88], [-wPad * 0.5, -hPad * 0.35]
        ];
        const holeL = [[-0.016 * S, -hPad * 0.18], [-wPad * 0.32, -hPad * 0.40], [-wPad * 0.24, -hPad * 0.78], [-0.016 * S, -hPad * 0.84]];
        const holeR = [[0.016 * S, -hPad * 0.18], [0.016 * S, -hPad * 0.84], [wPad * 0.24, -hPad * 0.78], [wPad * 0.32, -hPad * 0.40]];
        const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, 0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1, holes: [holeL, holeR] }));
        const paddleMesh = makeMesh('mixer_paddle_beater', paddleGeo, matSteelRotary);
        paddleMesh.position.set(0, -0.12 * S, 0);
        rotorPivot.add(paddleMesh);
        paddleGeo.dispose();
    } else {
        const whiskDrop = beaterDrop - 0.12 * S;
        for (let w = 0; w < 4; w++) {
            const baseAng = (w / 4) * Math.PI;
            const pts = [];
            for (let k = 0; k <= 12; k++) {
                const u = k / 12;
                const phi = u * Math.PI;
                const rad = Math.sin(phi) * L.rBeater * 0.92;
                const y = -0.125 * S - (0.5 - 0.5 * Math.cos(phi * 2)) * whiskDrop * (u < 0.5 ? 1 : 1);
                const yTeardrop = -0.125 * S - Math.pow(Math.sin(phi), 0.72) * whiskDrop;
                const signSide = u <= 0.5 ? 1 : -1;
                const rLoop = Math.sin(phi * 2) * L.rBeater * 0.46;
                pts.push([Math.cos(baseAng) * rLoop * signSide, yTeardrop + 0 * y, Math.sin(baseAng) * rLoop * signSide]);
            }
            const wireLoop = makeMesh(`mixer_whisk_loop_${w + 1}`, makeTaperedTube(pts, 0.0065 * S, 18, 6), matSteelRotary);
            rotorPivot.add(wireLoop);
        }
    }

    // 8. Optional Rotary Stainless Wire Safety Guard Cage + Ingredient Chute
    if (hasSafetyCage) {
        const guardPivot = markNamedPart(mountPivotAtLocal('guard_pivot', animGroup, [0, L.headBotY + 0.008 * S, L.bowlZ], {
            role: 'safety_cage', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-120, 0] }
        }));

        const collarGeo = makeLatheProfile([
            [0.132 * S, -0.025 * S], [0.152 * S, -0.025 * S],
            [0.152 * S, 0.015 * S], [0.132 * S, 0.015 * S]
        ], 20);
        guardPivot.add(makeMesh('mixer_cage_collar', collarGeo, matSteel));
        collarGeo.dispose();

        const cageTopY = -0.022 * S;
        const cageBotY = (L.bowlTopY - L.headBotY) - 0.022 * S;
        for (const [ri, yRing] of [cageTopY - 0.032 * S, cageBotY].entries()) {
            const ringPts = [];
            for (let k = 0; k <= 14; k++) {
                const a = -Math.PI * 0.12 + (k / 14) * Math.PI * 1.24;
                ringPts.push([Math.cos(a) * L.rCage, yRing, Math.sin(a) * L.rCage]);
            }
            guardPivot.add(makeMesh(`mixer_cage_ring_${ri + 1}`, makeTaperedTube(ringPts, 0.0075 * S, 18, 6), matSteel));
        }

        for (let b = 0; b < 7; b++) {
            const a = -Math.PI * 0.08 + (b / 6) * Math.PI * 1.16;
            const pTop = [Math.cos(a) * 0.145 * S, cageTopY, Math.sin(a) * 0.145 * S];
            const pMid = [Math.cos(a) * L.rCage, cageTopY - 0.032 * S, Math.sin(a) * L.rCage];
            const pBot = [Math.cos(a) * L.rCage, cageBotY, Math.sin(a) * L.rCage];
            guardPivot.add(makeMesh(`mixer_cage_bar_${b + 1}`, makeTaperedTube([pTop, pMid, pBot], 0.0065 * S, 10, 6), matSteel));
        }

        const chuteMesh = makeMesh(
            'mixer_ingredient_chute',
            makeRoundedBox(0.11 * S, 0.055 * S, 0.12 * S, 0.010 * S, 1, 2.5),
            matSteel
        );
        chuteMesh.position.set(L.rCage * 0.68, cageTopY - 0.028 * S, L.rCage * 0.72);
        chuteMesh.rotation.set(0.32, Math.PI * 0.25, 0);
        guardPivot.add(chuteMesh);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.ptoY, L.ptoZ], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.08 * S, L.conduitY - 0.08 * S, L.conduitZ], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('bowl_interior', bowlLiftPivot, [0, bowlBotLocalY + L.bowlH * 0.45, bowlLocalZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([basePlinth, columnMesh, ctrlBox], { name: 'col_mixer_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([gearboxHead, bowlMesh], { name: 'col_mixer_head_bowl', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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