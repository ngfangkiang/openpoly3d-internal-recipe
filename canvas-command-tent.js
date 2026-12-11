// Asset: canvas_command_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tactical field HQ tent on compacted earth plinth with duckboard deck, flared canvas ridge roof, recessed vestibule, rolled flaps, guy lines, asymmetric comms mast/sandbags, and side briefing awning.

export const meta = {
    id: 'canvas_command_tent',
    name: 'Canvas Command Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'command', 'canvas', 'military', 'camp', 'rts_base', 'headquarters', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_field', options: ['olive_field', 'desert_khaki', 'arctic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        hasCommsAndSandbags: { type: 'boolean', group: 'structure', default: true },
        hasSideAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Field HQ', values: { colorway: 'olive_field', accentColor: '', footprintWidth: 4.4, hasCommsAndSandbags: true, hasSideAwning: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Outpost Tent', values: { colorway: 'olive_field', accentColor: '', footprintWidth: 3.8, hasCommsAndSandbags: false, hasSideAwning: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Battalion HQ', values: { colorway: 'desert_khaki', accentColor: '', footprintWidth: 5.0, hasCommsAndSandbags: true, hasSideAwning: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Command', values: { colorway: 'arctic_slate', accentColor: '#FF9E2C', footprintWidth: 4.4, hasCommsAndSandbags: true, hasSideAwning: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Briefing Pavilion', values: { colorway: 'desert_khaki', accentColor: '#FF9E2C', footprintWidth: 4.7, hasCommsAndSandbags: false, hasSideAwning: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_comms_tower', 'tactical_supply_crate', 'sandbag_bunker_wall', 'portable_generator_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSubdividedSheet,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_field', 'desert_khaki', 'arctic_slate'], 'olive_field');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const hasCommsAndSandbags = options.hasCommsAndSandbags !== undefined ? Boolean(options.hasCommsAndSandbags) : true;
    const hasSideAwning = options.hasSideAwning !== undefined ? Boolean(options.hasSideAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCommsAndSandbags, hasSideAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_field: { canvas: '#5E6E47', roof: '#4A5936', apron: '#3D482E', sandbag: '#B8A27A', pennant: '#C93B4B', earth: '#6D6254', glow: '#FF9E2C' },
        desert_khaki: { canvas: '#C9B182', roof: '#B09564', apron: '#8E754B', sandbag: '#D4C29A', pennant: '#C94B3B', earth: '#9E8764', glow: '#FFAE38' },
        arctic_slate: { canvas: '#A9B6C2', roof: '#7C8E9E', apron: '#5A6A78', sandbag: '#C4CCD4', pennant: '#2F6FD6', earth: '#6A747E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_field;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 2.2) * S,
        plinthH: 0.22 * S,
        plinthD: 5.0 * S,
        wallW: footprintWidth * S,
        wallH: 2.15 * S,
        wallD: 3.1 * S,
        wallTaper: 0.92,
        roofW: (footprintWidth + 0.65) * S,
        roofD: 3.85 * S,
        pitchH: 1.48 * S,
        roofThick: 0.14 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.12) * S,
        entryX: -0.32 * S,
        hasCommsAndSandbags,
        hasSideAwning
    });

    const matEarth = makeMat('mat_tent_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_tent_roof', 'primary_surface', { color: pal.roof, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matApron = makeMat('mat_tent_apron', 'secondary_trim', { color: pal.apron, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matTimber = makeMat('mat_tent_timber', 'wood_natural', { color: '#7D5432', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matSandbag = makeMat('mat_tent_sandbag', 'secondary_trim', { color: pal.sandbag, roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matLeather = makeMat('mat_tent_leather', 'secondary_trim', { color: '#5A3A22', roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matRope = makeMat('mat_tent_rope', 'secondary_trim', { color: '#C9B38A', roughness: 0.85, metalness: 0.01 });
    const matPennant = makeMat('mat_tent_pennant', 'cloth_accent', { color: pal.pennant, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', { color: '#4B535E', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_tent_glass', 'glass_clear', { color: '#CBE8F6', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_field;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_earth) matByName.mat_tent_earth.color.set(p.earth);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_apron) matByName.mat_tent_apron.color.set(p.apron);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_pennant) matByName.mat_tent_pennant.color.set(p.pennant);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.22);
            setNightEmissive(matByName.mat_tent_glow, g, 1.50);
        }
    });

    // 1. Plinth & Duckboard Foundation
    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckH = 0.09 * S;
    const deck = markNamedPart(makeMesh('tent_duckboard_deck', makeRoundedBox(L.wallW + 0.26 * S, deckH, L.wallD + 0.26 * S, 0.025 * S, 2, 2.5), matTimber));
    deck.position.set(0, L.plinthH + deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(deck);

    const entryStep = makeMesh('tent_entry_step', makeRoundedBox(1.38 * S, 0.07 * S, 0.44 * S, 0.02 * S, 1, 2.5), matTimber);
    entryStep.position.set(L.entryX, L.plinthH + 0.025 * S, L.wallD * 0.5 + 0.26 * S);
    animGroup.add(entryStep);

    // 2. Primary Tapered Canvas Walls & Mud Skirt
    const wallBaseY = L.plinthH + deckH - 0.03 * S;
    const wallMesh = markNamedPart(makeMesh('tent_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.09 * S, 2, 2.4, L.wallTaper), matCanvas));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const apronH = 0.30 * S;
    const mudSkirt = makeMesh('tent_mud_skirt', makeRoundedBox(L.wallW + 0.07 * S, apronH, L.wallD + 0.07 * S, 0.04 * S, 2, 2.45, 0.96), matApron);
    mudSkirt.position.set(0, wallBaseY + apronH * 0.5, 0);
    animGroup.add(mudSkirt);

    // Corner Upright Poles & Brass Ferrules
    const poleGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.058 * S, 0.08 * S], [0.048 * S, 0.12 * S],
        [0.046 * S, L.wallH - 0.06 * S], [0.058 * S, L.wallH], [0, L.wallH]
    ], 10);
    const ferruleGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.12 * S], [0, 0.12 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * (L.wallW * 0.475);
            const pz = sz * (L.wallD * 0.475);
            const pole = makeMesh(`tent_corner_pole_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, poleGeo, matTimber);
            pole.position.set(px, wallBaseY - 0.02 * S, pz);
            const fer = makeMesh(`tent_pole_ferrule_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
            fer.position.set(px, wallBaseY + L.wallH * 0.45, pz);
            animGroup.add(pole, fer);
        }
    }
    poleGeo.dispose();
    ferruleGeo.dispose();

    // 3. Sweeping Flared Canvas Ridge Roof & Gables (ridgeAxis: 'x')
    const roofBaseY = wallBaseY + L.wallH - 0.07 * S;
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgePole = markNamedPart(makeMesh('tent_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.24 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgePole.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgePole);

    const capGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.07 * S], [0.075 * S, 0.14 * S], [0, 0.16 * S]], 10);
    for (const sx of [-1, 1]) {
        const rCap = makeMesh(`ridge_end_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
        rCap.position.set(sx * (L.roofW * 0.5 + 0.08 * S), roofBaseY + L.pitchH + 0.05 * S, 0);
        rCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        animGroup.add(rCap);
    }
    capGeo.dispose();

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sx * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // Twin Canvas Roof Ventilator Hoods (Top-Down Silhouette Polish)
    const ventBaseGeo = makeRoundedBox(0.56 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.5);
    const ventCapGeo = makeRoundedBox(0.68 * S, 0.09 * S, 0.54 * S, 0.03 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const vx = sx * (L.wallW * 0.24);
        const vb = makeMesh(`roof_vent_base_${sx > 0 ? 'l' : 'r'}`, ventBaseGeo, matApron);
        vb.position.set(vx, roofBaseY + L.pitchH + 0.06 * S, 0);
        const vc = makeMesh(`roof_vent_cap_${sx > 0 ? 'l' : 'r'}`, ventCapGeo, matRoof);
        vc.position.set(vx, roofBaseY + L.pitchH + 0.16 * S, 0);
        animGroup.add(vb, vc);
    }
    ventBaseGeo.dispose();
    ventCapGeo.dispose();

    // Tensioned Guy Ropes & Ground Stakes (Clamped strictly inside plinth)
    const stakeGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.05 * S], [0.032 * S, 0.28 * S], [0.046 * S, 0.32 * S], [0, 0.34 * S]], 8);
    const guyXs = [-L.wallW * 0.44, 0, L.wallW * 0.44];
    const stakeZAbs = Math.min(L.plinthD * 0.5 - 0.18 * S, L.roofD * 0.5 + 0.42 * S);
    for (const sz of [-1, 1]) {
        for (const [gi, gx] of guyXs.entries()) {
            if (sz > 0 && Math.abs(gx - L.entryX) < 0.72 * S) continue;
            const eaveY = roofBaseY + evalFlaredRoofY(gx, sz * (L.roofD * 0.48), L.roofW, L.pitchH, L.roofD, L.roofSag, 'x');
            const eavePt = [gx, eaveY, sz * (L.roofD * 0.48)];
            const stakePt = [gx, L.plinthH + 0.16 * S, sz * stakeZAbs];
            makeStrutBetween(`guy_rope_${sz > 0 ? 'f' : 'b'}_${gi + 1}`, eavePt, stakePt, 0.014 * S, matRope, { parent: animGroup, embed: 0.02 * S });
            const stake = makeMesh(`tent_stake_${sz > 0 ? 'f' : 'b'}_${gi + 1}`, stakeGeo, matSteel);
            stake.position.set(gx, L.plinthH - 0.03 * S, sz * stakeZAbs);
            stake.rotation.x = sz * 0.26;
            animGroup.add(stake);
        }
    }
    stakeGeo.dispose();

    // 4. Front Recessed Entrance Vestibule, Rolled Flaps, Entry Canopy & Lantern
    const entryH = 1.66 * S;
    const entryW = 1.16 * S;
    const zFrontAtEntry = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * (0.15)) + 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('tent_entry_vestibule', makeRecessedPanel(entryW, entryH, 0.26 * S, 0.10 * S, 0.18 * S, 0.02 * S), matApron));
    doorFrame.position.set(L.entryX, wallBaseY + entryH * 0.5, zFrontAtEntry);
    animGroup.add(doorFrame);

    const entryGlow = makeMesh('tent_entry_glow', makeRoundedBox(entryW - 0.24 * S, entryH - 0.22 * S, 0.05 * S, 0.015 * S, 1, 2.6), matGlow, false);
    entryGlow.position.set(L.entryX, wallBaseY + entryH * 0.5, zFrontAtEntry - 0.02 * S);
    animGroup.add(entryGlow);

    const flapGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.125 * S, 0.18 * S], [0.105 * S, entryH * 0.5],
        [0.12 * S, entryH * 0.85], [0.095 * S, entryH], [0, entryH]
    ], 10);
    const strapGeo = makeLatheProfile([[0, 0], [0.132 * S, 0], [0.132 * S, 0.07 * S], [0, 0.07 * S]], 10);
    for (const sx of [-1, 1]) {
        const fx = L.entryX + sx * (entryW * 0.5 + 0.06 * S);
        const fz = zFrontAtEntry + 0.09 * S;
        const flap = markNamedPart(makeMesh(`entry_rolled_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matCanvas));
        flap.position.set(fx, wallBaseY, fz);
        const strap = makeMesh(`flap_tie_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
        strap.position.set(fx, wallBaseY + entryH * 0.52, fz);
        animGroup.add(flap, strap);
    }
    flapGeo.dispose();
    strapGeo.dispose();

    // Front Entrance Awning Canopy & Field Lantern
    const entryCanopy = markNamedPart(makeMesh('tent_entry_canopy', makeRoundedBox(1.62 * S, 0.11 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof));
    entryCanopy.position.set(L.entryX, wallBaseY + entryH + 0.24 * S, zFrontAtEntry + 0.34 * S);
    entryCanopy.rotation.x = 0.22;
    animGroup.add(entryCanopy);
    for (const sx of [-1, 1]) {
        const px = L.entryX + sx * 0.68 * S;
        makeStrutBetween(`entry_canopy_pole_${sx > 0 ? 'l' : 'r'}`, [px, L.plinthH - 0.02 * S, zFrontAtEntry + 0.64 * S], [px, wallBaseY + entryH + 0.14 * S, zFrontAtEntry + 0.64 * S], 0.036 * S, matSteel, { parent: animGroup, embed: 0.025 * S });
    }

    const lanX = L.entryX + 0.68 * S, lanZ = zFrontAtEntry + 0.64 * S;
    makeStrutBetween('entry_lantern_arm', [lanX, wallBaseY + entryH - 0.04 * S, lanZ], [lanX + 0.18 * S, wallBaseY + entryH - 0.04 * S, lanZ + 0.08 * S], 0.016 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    const lanCap = makeMesh('entry_lantern_cap', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.06 * S, 0.07 * S], [0, 0.08 * S]], 10), matBrass);
    lanCap.position.set(lanX + 0.18 * S, wallBaseY + entryH - 0.14 * S, lanZ + 0.08 * S);
    const lanGlass = makeMesh('entry_lantern_glass', makeLatheProfile([[0, 0], [0.082 * S, 0], [0.088 * S, 0.16 * S], [0, 0.16 * S]], 10), matGlass, false);
    lanGlass.position.set(lanX + 0.18 * S, wallBaseY + entryH - 0.30 * S, lanZ + 0.08 * S);
    const lanCore = makeMesh('entry_lantern_core', makeSmoothBlob(0.05 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.3 }), matGlow, false);
    lanCore.position.set(lanX + 0.18 * S, wallBaseY + entryH - 0.22 * S, lanZ + 0.08 * S);
    const lanBase = makeMesh('entry_lantern_base', makeLatheProfile([[0, 0], [0.095 * S, 0], [0.095 * S, 0.05 * S], [0, 0.05 * S]], 10), matBrass);
    lanBase.position.set(lanX + 0.18 * S, wallBaseY + entryH - 0.35 * S, lanZ + 0.08 * S);
    animGroup.add(lanCap, lanGlass, lanCore, lanBase);

    // 512px Command HQ Emblem Decal on Front Fascia
    const hqBadgeMat = makeCanvasDecal('mat_hq_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B3325';
        ctx2d.beginPath();
        ctx2d.roundRect(18, 18, w - 36, h - 36, 36);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6B84C';
        const cx = w * 0.5, cy = h * 0.38, rOut = 88, rIn = 38;
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? rOut : rIn;
            const px = cx + Math.cos(ang) * r, py = cy + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 84px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01', w * 0.5, h * 0.74, w - 80);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    const badgePlaque = makeMesh('tent_hq_plaque', makeRoundedBox(0.56 * S, 0.56 * S, 0.06 * S, 0.02 * S, 1, 2.5), matTimber);
    badgePlaque.position.set(L.entryX, roofBaseY + 0.56 * S, L.roofD * 0.36);
    badgePlaque.rotation.x = -0.32;
    animGroup.add(badgePlaque);
    mountSurfaceDecal('tent_hq_badge_decal', badgePlaque, hqBadgeMat, [0.46 * S, 0.46 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

    // 5. Canvas Mesh Windows with Storm Flaps (Front-Right, Rear x2, Side)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.68 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.58 * S, 0.50 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winFlapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.072 * S, 0.80 * S], [0, 0.80 * S]], 8);
    const winY = wallBaseY + 1.24 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    for (const [wi, wx, wz, ry, tilt] of [
        [1, L.wallW * 0.25, L.wallD * 0.5 * taperWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.24, -(L.wallD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.24, -(L.wallD * 0.5 * taperWin + 0.02 * S), Math.PI, -slopeZ],
        [4, -(L.wallW * 0.5 * taperWin + 0.02 * S), 0.18 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matApron);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.015 * S, winY, wz + Math.cos(ry) * 0.015 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const wFlap = makeMesh(`tent_win_flap_${wi}`, winFlapGeo, matRoof);
        wFlap.position.set(wx + Math.sin(ry) * 0.08 * S, winY + 0.36 * S, wz + Math.cos(ry) * 0.08 * S);
        wFlap.rotation.set(0, ry, Math.PI * 0.5);
        wFlap.translateY(-0.40 * S);
        animGroup.add(wf, wg, wFlap);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winFlapGeo.dispose();

    // 6. Rear Detail (back_34 Polish: Supply Crates & Field Power Box)
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.48 * S, 0.03 * S, 2, 2.5));
    const rearCrate1 = makeMesh('rear_supply_crate_1', crateGeo, matTimber);
    rearCrate1.position.set(L.wallW * 0.22, L.plinthH + 0.21 * S, -(L.wallD * 0.5 + 0.36 * S));
    rearCrate1.rotation.y = 0.08;
    const rearCrate2 = makeMesh('rear_supply_crate_2', crateGeo, matApron);
    rearCrate2.position.set(L.wallW * 0.24, L.plinthH + 0.63 * S, -(L.wallD * 0.5 + 0.38 * S));
    rearCrate2.rotation.y = -0.14;
    crateGeo.dispose();

    const powerBox = makeMesh('rear_power_box', makeRoundedBox(0.54 * S, 0.48 * S, 0.34 * S, 0.03 * S, 2, 2.5), matSteel);
    powerBox.position.set(-L.wallW * 0.22, L.plinthH + 0.23 * S, -(L.wallD * 0.5 + 0.32 * S));
    animGroup.add(rearCrate1, rearCrate2, powerBox);

    // 7. Structure Knob 1: Asymmetric Comms Mast, Skinned Command Pennant & Sandbag Breastwork
    if (L.hasCommsAndSandbags) {
        const mastX = -(L.wallW * 0.5 + 0.54 * S);
        const mastZ = -L.wallD * 0.26;
        const mastH = L.wallH + L.pitchH + 0.95 * S;

        const mastBase = markNamedPart(makeMesh('comms_mast_base', makeRoundedBox(0.56 * S, 0.26 * S, 0.56 * S, 0.04 * S, 2, 2.5), matSteel));
        mastBase.position.set(mastX, L.plinthH + 0.12 * S, mastZ);
        const mastPole = markNamedPart(makeMesh('comms_mast_pole', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, mastH * 0.55], [0.036 * S, mastH], [0, mastH]], 10), matSteel));
        mastPole.position.set(mastX, L.plinthH + 0.20 * S, mastZ);
        const mastCross = makeMesh('comms_antenna_bar', makeRoundedBox(0.84 * S, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matSteel);
        mastCross.position.set(mastX, L.plinthH + mastH - 0.18 * S, mastZ);
        const mastBeacon = makeMesh('comms_beacon_tip', makeSmoothBlob(0.08 * S, { wSeg: 10, hSeg: 8, amp: 0.03 }), matGlow, false);
        mastBeacon.position.set(mastX, L.plinthH + mastH + 0.16 * S, mastZ);
        animGroup.add(mastBase, mastPole, mastCross, mastBeacon);

        for (const sx of [-1, 1]) {
            const prong = makeMesh(`comms_antenna_prong_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.42 * S, 0.04 * S, 0.01 * S, 1, 2.5), matBrass);
            prong.position.set(mastX + sx * 0.36 * S, L.plinthH + mastH - 0.12 * S, mastZ);
            animGroup.add(prong);
        }

        // Field Radio Case beside Comms Mast with 256px Telemetry Decal
        const radioCase = markNamedPart(makeMesh('comms_radio_case', makeRecessedPanel(0.56 * S, 0.42 * S, 0.38 * S, 0.05 * S, 0.04 * S, 0.015 * S), matSteel));
        radioCase.position.set(mastX, L.plinthH + 0.44 * S, mastZ + 0.46 * S);
        radioCase.rotation.y = 0.25;
        animGroup.add(radioCase);

        const radioScreenMat = makeCanvasDecal('mat_radio_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0F241D';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#38E89A';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            for (let x = 16; x < w - 16; x += 12) {
                const y = h * 0.52 + Math.sin(x * 0.08) * 38 * Math.cos(x * 0.03);
                if (x === 16) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
            }
            ctx2d.stroke();
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('CH-04 SYNC', 24, 48, w - 48);
        }, { width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.08, dayEmissive: '#22AA66', dayEmissiveIntensity: 0.18, nightEmissive: '#38E89A', nightEmissiveIntensity: 0.95 });
        mountSurfaceDecal('comms_radio_screen', radioCase, radioScreenMat, [0.40 * S, 0.26 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup });

        // Command Pennant Flagpole with Skinned Fluttering Pennant
        const flagX = -(L.wallW * 0.5 + 0.58 * S);
        const flagZ = L.wallD * 0.38;
        const flagH = L.wallH + 1.25 * S;
        const flagPole = markNamedPart(makeMesh('command_flag_pole', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.038 * S, flagH], [0.056 * S, flagH + 0.06 * S], [0, flagH + 0.10 * S]], 8), matTimber));
        flagPole.position.set(flagX, L.plinthH - 0.02 * S, flagZ);
        animGroup.add(flagPole);

        const pennantGeo = makeSubdividedSheet(0.84 * S, 0.42 * S, 0.022 * S, { segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.85, curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false });
        pennantGeo.translate(0.02 * S, -0.21 * S, 0);
        const flagRig = bindAutoSkinByAxis('flag_pennant', pennantGeo, matPennant, { boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup });
        flagRig.group.position.set(flagX, L.plinthH + flagH - 0.24 * S, flagZ);

        // Front-Right Sandbag Breastwork (Clamped strictly inside plinth)
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.45, scaleY: 0.56, scaleZ: 0.82 });
        const sbZ = Math.min(L.plinthD * 0.5 - 0.34 * S, L.wallD * 0.5 + 0.52 * S);
        const sbStartX = -(L.wallW * 0.5 + 0.32 * S);
        for (let b = 0; b < 4; b++) {
            const bx = sbStartX + b * 0.44 * S;
            const b1 = makeMesh(`sandbag_t1_${b + 1}`, bagGeo, matSandbag);
            b1.position.set(bx, L.plinthH + 0.11 * S, sbZ + (b === 0 ? -0.10 * S : 0));
            b1.rotation.y = (b === 0 ? 0.35 : 0) + (rand() - 0.5) * 0.12;
            animGroup.add(b1);
            if (b < 3) {
                const b2 = makeMesh(`sandbag_t2_${b + 1}`, bagGeo, matSandbag);
                b2.position.set(bx + 0.22 * S, L.plinthH + 0.31 * S, sbZ + (b === 0 ? -0.04 * S : 0));
                b2.rotation.y = (rand() - 0.5) * 0.14;
                animGroup.add(b2);
            }
        }
        bagGeo.dispose();
    }

    // 8. Structure Knob 2: Asymmetric Side Briefing Awning & Tactical Map Table (+X)
    if (L.hasSideAwning) {
        const awnW = 0.96 * S;
        const awnD = 2.15 * S;
        const awnCenterX = L.wallW * 0.5 + awnW * 0.46;
        const awnCloth = markNamedPart(makeMesh('side_briefing_awning', makeRoundedBox(awnW, 0.09 * S, awnD, 0.025 * S, 2, 2.4), matRoof));
        awnCloth.position.set(awnCenterX, wallBaseY + L.wallH - 0.24 * S, 0);
        awnCloth.rotation.z = -0.22;
        animGroup.add(awnCloth);

        const awnPoleX = L.wallW * 0.5 + awnW - 0.08 * S;
        for (const sz of [-1, 1]) {
            const pz = sz * (awnD * 0.44);
            makeStrutBetween(`side_awning_pole_${sz > 0 ? 'f' : 'b'}`, [awnPoleX, L.plinthH - 0.02 * S, pz], [awnPoleX, wallBaseY + L.wallH - 0.34 * S, pz], 0.034 * S, matTimber, { parent: animGroup, embed: 0.025 * S });
        }

        // Folding Field Map Table under Awning
        const tblX = L.wallW * 0.5 + 0.48 * S;
        const tblH = 0.78 * S;
        const tblW = 0.56 * S, tblD = 1.18 * S;
        const tblTop = markNamedPart(makeMesh('field_map_table', makeRoundedBox(tblW, 0.07 * S, tblD, 0.018 * S, 2, 2.5), matTimber));
        tblTop.position.set(tblX, L.plinthH + tblH, 0);
        animGroup.add(tblTop);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `map_table_leg_${sx > 0 ? 'o' : 'i'}_${sz > 0 ? 'f' : 'b'}`,
                    [tblX + sx * 0.22 * S, L.plinthH - 0.015 * S, sz * 0.48 * S],
                    [tblX + sx * 0.18 * S, L.plinthH + tblH - 0.02 * S, sz * 0.44 * S],
                    0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }

        const mapDecalMat = makeCanvasDecal('mat_tactical_map', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8DCC2';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#9C8B6E';
            ctx2d.lineWidth = 4;
            for (let g = 64; g < w; g += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(g, 0); ctx2d.lineTo(g, h); ctx2d.stroke();
            }
            for (let g = 64; g < h; g += 64) {
                ctx2d.beginPath(); ctx2d.moveTo(0, g); ctx2d.lineTo(w, g); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.48, h * 0.45, 76, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#2F6FD6';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.20, h * 0.80);
            ctx2d.quadraticCurveTo(w * 0.45, h * 0.62, w * 0.72, h * 0.34);
            ctx2d.stroke();
            ctx2d.fillStyle = '#2A2E34';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillText('SECTOR 4', 32, 56, w - 64);
        }, { width: 512, height: 512, transparent: false, roughness: 0.65, metalness: 0.02 });
        mountSurfaceDecal('field_map_decal', tblTop, mapDecalMat, [tblW * 0.82, tblD * 0.84], { face: '+y', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.entryX, L.plinthH, L.wallD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.25, wallBaseY + 0.62 * S, L.wallD * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_tent_structure', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}