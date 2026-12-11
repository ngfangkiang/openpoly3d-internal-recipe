// Asset: tactical_guard_booth | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Armored vinyl-chibi tactical checkpoint guard booth with optional boom barrier gate & roof comms rig.

export const meta = {
    id: 'tactical_guard_booth',
    name: 'Tactical Guard Booth',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'checkpoint_barrier', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tactical', 'guard_booth', 'checkpoint', 'military', 'rts_base', 'security', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'urban_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 2.3, min: 2.0, max: 2.6, step: 0.1 },
        hasBarrierGate: { type: 'boolean', group: 'structure', default: true },
        hasRoofComms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Checkpoint', values: { colorway: 'olive_drab', accentColor: '', boothWidth: 2.3, hasBarrierGate: true, hasRoofComms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'olive_drab', accentColor: '', boothWidth: 2.0, hasBarrierGate: false, hasRoofComms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Sector Gate', values: { colorway: 'urban_slate', accentColor: '', boothWidth: 2.6, hasBarrierGate: true, hasRoofComms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Post', values: { colorway: 'urban_slate', accentColor: '#FF9E2C', boothWidth: 2.4, hasBarrierGate: true, hasRoofComms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Gatehouse', values: { colorway: 'desert_sand', accentColor: '#00E5FF', boothWidth: 2.2, hasBarrierGate: true, hasRoofComms: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tactical_concrete_barrier', 'tactical_watchtower', 'military_radar_dish', 'security_floodlight_pole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_slate'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 2.0, 2.6, 2.3);
    const hasBarrierGate = options.hasBarrierGate !== undefined ? Boolean(options.hasBarrierGate) : true;
    const hasRoofComms = options.hasRoofComms !== undefined ? Boolean(options.hasRoofComms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, hasBarrierGate, hasRoofComms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: { armor: '#536249', trim: '#343B34', concrete: '#7D848B', sandbag: '#B8A47E', roof: '#45503F', stripe: '#D6453A', glow: '#FF9E2C', ui: '#00E5FF' },
        desert_sand: { armor: '#B59B72', trim: '#4A4238', concrete: '#8E887E', sandbag: '#CBB894', roof: '#98805A', stripe: '#D87A2A', glow: '#FFB732', ui: '#00E5FF' },
        urban_slate: { armor: '#525E6B', trim: '#2E343D', concrete: '#757C85', sandbag: '#939698', roof: '#3D4754', stripe: '#D93B3B', glow: '#FF9E2C', ui: '#38D9FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (boothWidth + 0.92) * S,
        plinthH: 0.22 * S,
        plinthD: 2.95 * S,
        curbInset: 0.08 * S,
        curbH: 0.07 * S,
        cabinW: boothWidth * S,
        cabinD: 2.10 * S,
        lowerWallH: 1.08 * S,
        winBandH: 1.04 * S,
        upperCollarH: 0.32 * S,
        roofOverhangX: 0.36 * S,
        roofOverhangFront: 0.56 * S,
        roofOverhangBack: 0.24 * S,
        roofH: 0.24 * S,
        pillarW: 0.22 * S,
        barrierPadW: 1.15 * S,
        barrierPadD: 1.30 * S,
        barrierArmLen: 2.35 * S,
        wallTaper: roleProfile.wallTaper || 0.94
    });

    const wallBaseY = L.plinthH + L.curbH - 0.02 * S;
    const sillY = wallBaseY + L.lowerWallH;
    const headerY = sillY + L.winBandH;
    const roofBaseY = headerY + L.upperCollarH - 0.03 * S;
    const roofTopY = roofBaseY + L.roofH;
    const roofW = L.cabinW + L.roofOverhangX * 2;
    const roofD = L.cabinD + L.roofOverhangFront + L.roofOverhangBack;
    const roofCenterZ = (L.roofOverhangFront - L.roofOverhangBack) * 0.5;

    const matArmor = makeMat('mat_booth_armor', 'primary_surface', { color: pal.armor, roughness: 0.48, metalness: 0.14, microKind: 'panel_lines' });
    const matRoof = makeMat('mat_booth_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.16, microKind: 'panel_lines' });
    const matTrim = makeMat('mat_booth_trim', 'secondary_trim', { color: pal.trim, roughness: 0.62, metalness: 0.12, microKind: 'rubber' });
    const matConcrete = makeMat('mat_booth_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02 });
    const matSteel = makeMat('mat_booth_steel', 'metal_hardware', { color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_booth_iron', 'metal_hardware', { color: '#39404A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matSandbag = makeMat('mat_booth_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripeRed = makeMat('mat_booth_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.42, metalness: 0.06 });
    const matWhite = makeMat('mat_booth_white', 'primary_surface', { color: '#ECEAE2', roughness: 0.44, metalness: 0.04 });
    const matHazardYellow = makeMat('mat_booth_hazard', 'secondary_trim', { color: '#E8B229', roughness: 0.46, metalness: 0.06 });
    const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
        color: '#8CD0EC', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_booth_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matInteriorLamp = makeMat('mat_booth_lamp', 'emissive_core', {
        color: '#FFF2D6', roughness: 0.18, metalness: 0.04,
        emissive: '#FFE4A8', emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: '#FFE4A8', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FFE4A8', nightEmissiveIntensity: 1.35
    });

    const matSignDecal = makeCanvasDecal('mat_booth_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#262C33';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E8B229';
        for (let i = -4; i < 16; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, h - 42);
            ctx.lineTo(i * 44 + 22, h - 42);
            ctx.lineTo(i * 44 + 6, h);
            ctx.lineTo(i * 44 - 16, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#E8B229';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 56);
        ctx.fillStyle = '#F2F4F7';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHECKPOINT 04', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#E8B229';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('AUTHORIZED ACCESS ONLY', w * 0.5, h * 0.66, w - 56);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.14 });

    const matMonitorDecal = makeCanvasDecal('mat_booth_monitor_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.52, h * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.52, h * 0.16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#00E5FF';
        ctx.beginPath();
        ctx.arc(w * 0.38, h * 0.44, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#8CEEFF';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SEC-CAM 01', w * 0.56, h * 0.34, w * 0.38);
        ctx.fillText('GATE: ARMED', w * 0.56, h * 0.54, w * 0.38);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('STATUS: OK', w * 0.56, h * 0.74, w * 0.38);
    }, {
        width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
        emissive: pal.ui, emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: pal.ui, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.ui, nightEmissiveIntensity: 1.15
    });

    const matHazardBadge = makeCanvasDecal('mat_booth_hazard_badge', (ctx, w, h) => {
        ctx.fillStyle = '#E8B229';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#23282E';
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 48, 0);
            ctx.lineTo(i * 48 + 24, 0);
            ctx.lineTo(i * 48 - 20, h);
            ctx.lineTo(i * 48 - 44, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#23282E';
        ctx.fillRect(28, h * 0.28, w - 56, h * 0.44);
        ctx.fillStyle = '#F7D25C';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOP', w * 0.5, h * 0.5, w - 72);
    }, { width: 256, height: 192, roughness: 0.40, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_armor) matByName.mat_booth_armor.color.set(p.armor);
        if (matByName.mat_booth_roof) matByName.mat_booth_roof.color.set(p.roof);
        if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
        if (matByName.mat_booth_concrete) matByName.mat_booth_concrete.color.set(p.concrete);
        if (matByName.mat_booth_sandbag) matByName.mat_booth_sandbag.color.set(p.sandbag);
        if (matByName.mat_booth_stripe) matByName.mat_booth_stripe.color.set(p.stripe);
        if (matByName.mat_booth_beacon) {
            matByName.mat_booth_beacon.color.set(g);
            setDayEmissive(matByName.mat_booth_beacon, g, 0.28);
            setNightEmissive(matByName.mat_booth_beacon, g, 1.65);
        }
        if (matByName.mat_booth_lamp) {
            setDayEmissive(matByName.mat_booth_lamp, '#FFE4A8', 0.20);
            setNightEmissive(matByName.mat_booth_lamp, '#FFE4A8', 1.35);
        }
        if (matByName.mat_booth_monitor_decal) {
            setDayEmissive(matByName.mat_booth_monitor_decal, p.ui, 0.45);
            setNightEmissive(matByName.mat_booth_monitor_decal, p.ui, 1.15);
        }
    });

    // 1. Concrete Foundation Plinth & Upper Curb
    const plinth = markNamedPart(makeMesh('booth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCurb = makeMesh('booth_plinth_curb', makeRoundedBox(L.plinthW - L.curbInset * 2, L.curbH + 0.02 * S, L.plinthD - L.curbInset * 2, 0.03 * S, 2, 2.5), matConcrete);
    plinthCurb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinthCurb);

    const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.04 * S, 0.16 * S, 0.015 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`plinth_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPlateGeo, matDarkIron);
            bolt.position.set(sx * (L.plinthW * 0.5 - 0.22 * S), L.plinthH + L.curbH + 0.005 * S, sz * (L.plinthD * 0.5 - 0.22 * S));
            animGroup.add(bolt);
        }
    }
    anchorPlateGeo.dispose();

    // 2. Armored Cabin Lower Hull, Corner Steel Pillars & Upper Collar
    const lowerHull = markNamedPart(makeMesh('booth_lower_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW, L.lowerWallH, L.cabinD, 0.06 * S, 2, 2.4, L.wallTaper)), matArmor));
    lowerHull.position.set(0, wallBaseY + L.lowerWallH * 0.5, 0);
    animGroup.add(lowerHull);

    const armorSkirt = makeMesh('booth_armor_skirt', makeRoundedBox(L.cabinW + 0.08 * S, 0.28 * S, L.cabinD + 0.08 * S, 0.04 * S, 2, 2.5), matTrim);
    armorSkirt.position.set(0, wallBaseY + 0.14 * S, 0);
    animGroup.add(armorSkirt);

    const upperCollar = markNamedPart(makeMesh('booth_upper_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW * 0.96, L.upperCollarH, L.cabinD * 0.96, 0.05 * S, 2, 2.45)), matArmor));
    upperCollar.position.set(0, headerY + L.upperCollarH * 0.5 - 0.01 * S, 0);
    animGroup.add(upperCollar);

    const totalWallH = L.lowerWallH + L.winBandH + L.upperCollarH;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, totalWallH + 0.04 * S, L.pillarW, 0.03 * S, 2, 2.5));
    const bracketGeo = makeRoundedBox(L.pillarW + 0.06 * S, 0.12 * S, L.pillarW + 0.06 * S, 0.02 * S, 1, 2.5);
    const pxOff = L.cabinW * 0.5 - L.pillarW * 0.38;
    const pzOff = L.cabinD * 0.5 - L.pillarW * 0.38;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`cabin_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matDarkIron);
            p.position.set(sx * pxOff, wallBaseY + totalWallH * 0.5, sz * pzOff);
            const br = makeMesh(`pillar_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matSteel);
            br.position.set(sx * pxOff, sillY, sz * pzOff);
            animGroup.add(p, br);
        }
    }
    pillarGeo.dispose();
    bracketGeo.dispose();

    // 3. Recessed Panoramic Observation Windows & Interior Tactical Station
    const winMidY = sillY + L.winBandH * 0.5 - 0.01 * S;
    const frontWinW = L.cabinW - L.pillarW * 1.95;
    const sideWinW = L.cabinD - L.pillarW * 1.95;
    const winH = L.winBandH + 0.04 * S;

    const frontFrame = markNamedPart(makeMesh('booth_front_window', makeRecessedPanel(frontWinW, winH, 0.16 * S, 0.08 * S, 0.10 * S, 0.015 * S), matTrim));
    frontFrame.position.set(0, winMidY, L.cabinD * 0.5 - 0.07 * S);
    const frontGlass = makeMesh('booth_front_glass', makeRoundedBox(frontWinW - 0.14 * S, winH - 0.14 * S, 0.028 * S, 0.008 * S, 1, 2.6), matGlass, false);
    frontGlass.position.set(0, winMidY, L.cabinD * 0.5 - 0.05 * S);
    animGroup.add(frontFrame, frontGlass);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sf = makeMesh(`booth_side_window_${tag}`, makeRecessedPanel(0.16 * S, winH, sideWinW, 0.08 * S, 0.10 * S, 0.015 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matTrim);
        sf.position.set(sx * (L.cabinW * 0.5 - 0.07 * S), winMidY, 0);
        const sg = makeMesh(`booth_side_glass_${tag}`, makeRoundedBox(0.028 * S, winH - 0.14 * S, sideWinW - 0.14 * S, 0.008 * S, 1, 2.6), matGlass, false);
        sg.position.set(sx * (L.cabinW * 0.5 - 0.05 * S), winMidY, 0);
        animGroup.add(sf, sg);
    }

    // Front Pass-Through Check-In Shelf & Intercom
    const shelfW = frontWinW * 0.86;
    const passShelf = markNamedPart(makeMesh('front_counter_shelf', bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.09 * S, 0.34 * S, 0.02 * S, 2, 2.5)), matSteel));
    passShelf.position.set(0, sillY - 0.04 * S, L.cabinD * 0.5 + 0.15 * S);
    animGroup.add(passShelf);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `shelf_brace_${sx > 0 ? 'l' : 'r'}`,
            [sx * (shelfW * 0.36), sillY - 0.30 * S, L.cabinD * 0.5 - 0.02 * S],
            [sx * (shelfW * 0.36), sillY - 0.07 * S, L.cabinD * 0.5 + 0.26 * S],
            0.024 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const intercom = makeMesh('front_intercom_box', makeRoundedBox(0.16 * S, 0.24 * S, 0.09 * S, 0.02 * S, 2, 2.5), matDarkIron);
    intercom.position.set(-pxOff, sillY + 0.24 * S, L.cabinD * 0.5 + 0.05 * S);
    const intercomLed = makeMesh('front_intercom_led', makeRoundedBox(0.08 * S, 0.04 * S, 0.03 * S, 0.01 * S, 1, 2.6), matBeacon, false);
    intercomLed.position.set(-pxOff, sillY + 0.31 * S, L.cabinD * 0.5 + 0.09 * S);
    animGroup.add(intercom, intercomLed);

    // Interior Security Console, Desk & Ceiling Lamp (visible through panoramic glass)
    const intBackWall = makeMesh('interior_back_core', makeRoundedBox(L.cabinW - 0.28 * S, L.winBandH + 0.08 * S, 0.20 * S, 0.03 * S, 1, 2.5), matTrim);
    intBackWall.position.set(0, winMidY, -L.cabinD * 0.5 + 0.16 * S);
    const intDesk = makeMesh('interior_guard_desk', makeRoundedBox(frontWinW - 0.16 * S, 0.10 * S, 0.48 * S, 0.02 * S, 2, 2.5), matTrim);
    intDesk.position.set(0, sillY - 0.02 * S, L.cabinD * 0.5 - 0.38 * S);
    const intMonitor = markNamedPart(makeMesh('interior_security_monitor', makeRoundedBox(0.62 * S, 0.36 * S, 0.09 * S, 0.02 * S, 2, 2.5), matDarkIron));
    intMonitor.position.set(0.26 * S, sillY + 0.24 * S, L.cabinD * 0.5 - 0.44 * S);
    intMonitor.rotation.y = -0.22;
    const intLamp = makeMesh('interior_ceiling_lamp', makeRoundedBox(0.46 * S, 0.06 * S, 0.22 * S, 0.015 * S, 1, 2.5), matInteriorLamp, false);
    intLamp.position.set(0, headerY - 0.02 * S, 0.05 * S);
    animGroup.add(intBackWall, intDesk, intMonitor, intLamp);
    mountSurfaceDecal('interior_monitor_screen', intMonitor, matMonitorDecal, [0.54 * S, 0.28 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Back Wall (-Z) Recessed Armored Door, HVAC Compressor & Side Junction Box
    const doorW = 0.88 * S;
    const doorH = 1.92 * S;
    const doorX = -L.cabinW * 0.16;
    const backDoorFrame = markNamedPart(makeMesh('booth_back_door_frame', makeRecessedPanel(doorW, doorH, 0.22 * S, 0.08 * S, 0.16 * S, 0.018 * S, { upAxis: '-z' }), matDarkIron));
    backDoorFrame.position.set(doorX, wallBaseY + doorH * 0.5, -L.cabinD * 0.5 - 0.01 * S);
    const backDoorLeaf = makeMesh('booth_back_door_leaf', makeRoundedBox(doorW - 0.16 * S, doorH - 0.14 * S, 0.06 * S, 0.015 * S, 1, 2.5), matArmor);
    backDoorLeaf.position.set(doorX, wallBaseY + doorH * 0.5, -L.cabinD * 0.5 - 0.02 * S);
    const doorHandle = makeMesh('booth_back_door_handle', makeRoundedBox(0.05 * S, 0.22 * S, 0.07 * S, 0.012 * S, 1, 2.5), matSteel);
    doorHandle.position.set(doorX + doorW * 0.30, wallBaseY + 0.98 * S, -L.cabinD * 0.5 - 0.07 * S);
    animGroup.add(backDoorFrame, backDoorLeaf, doorHandle);

    const hvacX = L.cabinW * 0.28;
    const hvacY = wallBaseY + 1.38 * S;
    const hvacUnit = markNamedPart(makeMesh('booth_back_hvac', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.44 * S, 0.28 * S, 0.03 * S, 2, 2.5)), matSteel));
    hvacUnit.position.set(hvacX, hvacY, -L.cabinD * 0.5 - 0.14 * S);
    animGroup.add(hvacUnit);
    for (const ly of [-0.10 * S, 0, 0.10 * S]) {
        const louver = makeMesh(`hvac_louver_${ly > 0 ? 't' : ly < 0 ? 'b' : 'm'}`, makeRoundedBox(0.42 * S, 0.045 * S, 0.04 * S, 0.01 * S, 1, 2.5), matDarkIron);
        louver.position.set(hvacX, hvacY + ly, -L.cabinD * 0.5 - 0.28 * S);
        animGroup.add(louver);
    }
    for (const px of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(
            `hvac_pipe_${px > 0 ? 'l' : 'r'}`,
            [hvacX + px, hvacY - 0.20 * S, -L.cabinD * 0.5 - 0.12 * S],
            [hvacX + px, wallBaseY + 0.72 * S, -L.cabinD * 0.5 + 0.02 * S],
            0.022 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S }
        );
    }

    const fuseBox = makeMesh('side_junction_box', makeRoundedBox(0.14 * S, 0.42 * S, 0.34 * S, 0.02 * S, 2, 2.5), matDarkIron);
    fuseBox.position.set(-L.cabinW * 0.5 - 0.05 * S, wallBaseY + 0.62 * S, -0.36 * S);
    animGroup.add(fuseBox);
    makeStrutBetween('side_conduit_pipe', [-L.cabinW * 0.5 - 0.04 * S, wallBaseY + 0.80 * S, -0.36 * S], [-L.cabinW * 0.5 - 0.04 * S, roofBaseY + 0.05 * S, -0.36 * S], 0.020 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // 5. Overhanging Armored Roof Deck, Visor, Lifting Lugs & Front Checkpoint Sign
    const roofSlab = markNamedPart(makeMesh('booth_roof_slab', bakeConvexEdgeHighlight(makeRoundedBox(roofW, L.roofH, roofD, 0.06 * S, 2, 2.4)), matRoof));
    roofSlab.position.set(0, roofBaseY + L.roofH * 0.5, roofCenterZ);
    animGroup.add(roofSlab);

    const roofTray = makeMesh('booth_roof_tray', makeRecessedPanel(roofW - 0.34 * S, 0.14 * S, roofD - 0.38 * S, 0.12 * S, 0.08 * S, 0.02 * S, { upAxis: '+y' }), matTrim);
    roofTray.position.set(0, roofTopY + 0.04 * S, roofCenterZ - 0.04 * S);
    animGroup.add(roofTray);

    const roofVent = makeMesh('booth_roof_vent', makeRoundedBox(0.56 * S, 0.16 * S, 0.48 * S, 0.03 * S, 2, 2.5), matSteel);
    roofVent.position.set(-roofW * 0.22, roofTopY + 0.10 * S, roofCenterZ - 0.24 * S);
    animGroup.add(roofVent);

    const lugGeo = makeRoundedBox(0.10 * S, 0.14 * S, 0.16 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`roof_lifting_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matDarkIron);
            lug.position.set(sx * (roofW * 0.5 - 0.18 * S), roofTopY + 0.05 * S, roofCenterZ + sz * (roofD * 0.5 - 0.22 * S));
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    const signW = Math.min(roofW - 0.36 * S, 2.05 * S);
    const signPanel = markNamedPart(makeMesh('booth_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(signW, 0.48 * S, 0.12 * S, 0.025 * S, 2, 2.5)), matDarkIron));
    signPanel.position.set(0, roofTopY + 0.22 * S, roofCenterZ + roofD * 0.5 - 0.10 * S);
    animGroup.add(signPanel);
    mountSurfaceDecal('booth_sign_front_decal', signPanel, matSignDecal, [signW - 0.08 * S, 0.40 * S], {
        face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    // 6. Grounding Sandbags & Tactical Storage Crate (Strictly inside plinth bounds)
    const sbGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.55, scaleY: 0.58, scaleZ: 0.88, seed: 17 });
    const sbBaseX = -(L.cabinW * 0.5 + 0.16 * S);
    const sbMinX = -L.plinthW * 0.5 + 0.34 * S;
    const sbX = Math.max(sbBaseX, sbMinX);
    for (const [si, dx, dy, dz, ry] of [
        [1, 0, 0.10 * S, 0.55 * S, 0.12],
        [2, 0.02 * S, 0.10 * S, 0.92 * S, -0.18],
        [3, 0.01 * S, 0.24 * S, 0.72 * S, 0.05]
    ]) {
        const sb = makeMesh(`tactical_sandbag_${si}`, sbGeo, matSandbag);
        sb.position.set(sbX + dx, L.plinthH + L.curbH + dy, dz);
        sb.rotation.y = ry;
        animGroup.add(sb);
    }
    sbGeo.dispose();

    const crateW = 0.42 * S, crateH = 0.34 * S, crateD = 0.56 * S;
    const crateX = Math.min(L.cabinW * 0.5 + 0.18 * S, L.plinthW * 0.5 - crateW * 0.5 - 0.08 * S);
    const sideCrate = markNamedPart(makeMesh('tactical_ammo_crate', bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.03 * S, 2, 2.5)), matArmor));
    sideCrate.position.set(crateX, L.plinthH + L.curbH + crateH * 0.5 - 0.01 * S, -0.45 * S);
    const crateLid = makeMesh('tactical_ammo_crate_lid', makeRoundedBox(crateW + 0.04 * S, 0.06 * S, crateD + 0.04 * S, 0.015 * S, 1, 2.5), matTrim);
    crateLid.position.set(crateX, L.plinthH + L.curbH + crateH - 0.01 * S, -0.45 * S);
    animGroup.add(sideCrate, crateLid);

    // 7. Optional Rooftop Tactical Comms Mast, Parabolic Dish & Warning Beacon
    if (hasRoofComms) {
        const mastX = roofW * 0.24;
        const mastZ = roofCenterZ - 0.26 * S;
        const mastBaseY = roofTopY + 0.06 * S;
        const mastPedestal = markNamedPart(makeMesh('comms_mast_pedestal', makeRoundedBox(0.42 * S, 0.24 * S, 0.42 * S, 0.04 * S, 2, 2.5), matDarkIron));
        mastPedestal.position.set(mastX, mastBaseY + 0.12 * S, mastZ);
        animGroup.add(mastPedestal);

        const mastH = 1.25 * S;
        const mastPole = makeMesh('comms_mast_pole', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, mastH], [0, mastH]], 12), matSteel);
        mastPole.position.set(mastX, mastBaseY + 0.20 * S, mastZ);
        animGroup.add(mastPole);

        const dishProfile = [
            [0, 0], [0.07 * S, 0.01 * S], [0.24 * S, 0.08 * S], [0.32 * S, 0.14 * S],
            [0.30 * S, 0.16 * S], [0.20 * S, 0.10 * S], [0.05 * S, 0.04 * S], [0, 0.04 * S]
        ];
        const radarDish = markNamedPart(makeMesh('comms_radar_dish', makeLatheProfile(dishProfile, 16), matWhite));
        radarDish.position.set(mastX + 0.12 * S, mastBaseY + 0.86 * S, mastZ + 0.12 * S);
        radarDish.rotation.set(Math.PI * 0.36, -0.45, 0);
        animGroup.add(radarDish);

        makeStrutBetween('comms_dish_mount', [mastX, mastBaseY + 0.84 * S, mastZ], [mastX + 0.12 * S, mastBaseY + 0.86 * S, mastZ + 0.12 * S], 0.028 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });

        const whipH = 0.72 * S;
        const whip1 = makeMesh('comms_whip_antenna', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.008 * S, whipH], [0, whipH]], 8), matDarkIron);
        whip1.position.set(mastX - 0.14 * S, mastBaseY + 0.22 * S, mastZ - 0.12 * S);
        animGroup.add(whip1);

        // Strobe Beacon (beacon_core standard node)
        const beaconX = -roofW * 0.30;
        const beaconZ = roofCenterZ + roofD * 0.28;
        const beaconBase = makeMesh('beacon_housing', makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.03 * S, 2, 2.5), matDarkIron);
        beaconBase.position.set(beaconX, mastBaseY + 0.06 * S, beaconZ);
        const beaconCore = markNamedPart(makeMesh('beacon_core', makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.088 * S, 0.14 * S], [0.065 * S, 0.21 * S], [0, 0.23 * S]
        ], 14), matBeacon, false));
        beaconCore.position.set(beaconX, mastBaseY + 0.11 * S, beaconZ);
        const beaconCap = makeMesh('beacon_cage_cap', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S], [0, 0.035 * S]], 14), matDarkIron);
        beaconCap.position.set(beaconX, mastBaseY + 0.33 * S, beaconZ);
        animGroup.add(beaconBase, beaconCore, beaconCap);
    }

    // 8. Optional Articulated Checkpoint Boom Barrier Gate (barrier_pivot)
    let barrierHousingMesh = null;
    let barrierArmGroup = null;
    if (hasBarrierGate) {
        const padX = L.plinthW * 0.5 + L.barrierPadW * 0.5 - 0.06 * S;
        const padZ = 0.38 * S;
        const padH = L.plinthH - 0.02 * S;
        const barrierPad = makeMesh('barrier_concrete_pad', makeRoundedBox(L.barrierPadW, padH, L.barrierPadD, 0.05 * S, 2, 2.4), matConcrete);
        barrierPad.position.set(padX, padH * 0.5, padZ);
        animGroup.add(barrierPad);

        const houseW = 0.48 * S, houseH = 1.06 * S, houseD = 0.50 * S;
        const houseX = padX - 0.06 * S;
        barrierHousingMesh = markNamedPart(makeMesh('barrier_motor_housing', bakeConvexEdgeHighlight(makeRoundedBox(houseW, houseH, houseD, 0.045 * S, 2, 2.45)), matHazardYellow));
        barrierHousingMesh.position.set(houseX, padH + houseH * 0.5 - 0.01 * S, padZ);
        const houseCap = makeMesh('barrier_housing_cap', makeRoundedBox(houseW + 0.06 * S, 0.10 * S, houseD + 0.06 * S, 0.025 * S, 2, 2.5), matDarkIron);
        houseCap.position.set(houseX, padH + houseH + 0.02 * S, padZ);
        animGroup.add(barrierHousingMesh, houseCap);

        mountSurfaceDecal('barrier_housing_decal', barrierHousingMesh, matHazardBadge, [houseW * 0.76, houseH * 0.32], {
            face: '+z', surfaceOffset: 0.006 * S, offsetUV: [0, 0.04 * S], parent: animGroup
        });

        const pivotY = padH + houseH * 0.78;
        const pivotZ = padZ + houseD * 0.5 + 0.07 * S;
        const barrierPivot = mountPivotAtLocal('barrier_pivot', animGroup, [houseX, pivotY, pivotZ], {
            role: 'barrier_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [0, 82] }
        });
        const barrierOffset = makeOffsetGroup(barrierPivot, 'barrier_offset', { rot: [0, 0, 0.22] });
        barrierArmGroup = barrierOffset;

        const hubGeo = makeLatheProfile([[0, -0.09 * S], [0.13 * S, -0.09 * S], [0.13 * S, 0.09 * S], [0, 0.09 * S]], 14);
        hubGeo.rotateX(Math.PI * 0.5);
        const hubMesh = makeMesh('barrier_pivot_hub', hubGeo, matDarkIron);
        barrierOffset.add(hubMesh);

        const counterWeight = makeMesh('barrier_counterweight', makeRoundedBox(0.36 * S, 0.16 * S, 0.14 * S, 0.025 * S, 2, 2.5), matDarkIron);
        counterWeight.position.set(-0.24 * S, 0, 0);
        barrierOffset.add(counterWeight);

        const segCount = 6;
        const segLen = L.barrierArmLen / segCount;
        for (let i = 0; i < segCount; i++) {
            const segMat = i % 2 === 0 ? matStripeRed : matWhite;
            const seg = makeMesh(`barrier_arm_seg_${i + 1}`, makeRoundedBox(segLen + 0.01 * S, 0.10 * S, 0.065 * S, 0.018 * S, 1, 2.5), segMat);
            seg.position.set(0.10 * S + (i + 0.5) * segLen, 0, 0);
            barrierOffset.add(seg);
        }
        const tipLed = makeMesh('barrier_tip_beacon', makeRoundedBox(0.10 * S, 0.12 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBeacon, false);
        tipLed.position.set(0.10 * S + L.barrierArmLen + 0.04 * S, 0, 0);
        barrierOffset.add(tipLed);

        // Safety Bollard protecting the barrier housing
        const bollardH = 0.72 * S;
        const bollardX = Math.min(padX + L.barrierPadW * 0.5 - 0.16 * S, houseX + 0.42 * S);
        const bollardZ = padZ + L.barrierPadD * 0.5 - 0.16 * S;
        const bollard = makeMesh('barrier_safety_bollard', makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.085 * S, bollardH - 0.06 * S], [0.06 * S, bollardH], [0, bollardH]
        ], 12), matHazardYellow);
        bollard.position.set(bollardX, padH - 0.02 * S, bollardZ);
        const bollardBand = makeMesh('bollard_stripe_band', makeLatheProfile([
            [0, 0], [0.092 * S, 0], [0.092 * S, 0.12 * S], [0, 0.12 * S]
        ], 12), matDarkIron);
        bollardBand.position.set(bollardX, padH + bollardH * 0.62, bollardZ);
        animGroup.add(bollard, bollardBand);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.curbH, L.cabinD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.10 * S, roofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [pxOff, sillY + 0.26 * S, L.cabinD * 0.5 + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, lowerHull, roofSlab], { name: 'col_booth_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (hasBarrierGate && barrierHousingMesh && barrierArmGroup) {
        addAutoCollider(barrierHousingMesh, { name: 'col_barrier_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
        addAutoCollider(barrierArmGroup, { name: 'col_barrier_arm', type: 'box', parentNode: barrierArmGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}