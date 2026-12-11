// Asset: prison_guard_tower | Pack: tower_defense | OpenPoly3D V1.0 Recipe
// Concrete & Steel Watchtower Diorama with 360-deg Rotating Searchlight Turret (rotary_mechanism)
// Hero Asymmetry: Side Power Transformer, Caged Rear Ladder, PA Bullhorn & Warning Beacon

export const meta = {
    id: 'prison_guard_tower',
    name: 'Prison Guard Tower',
    pack: 'tower_defense',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'rotating_searchlight', 'night_windows', 'building_exterior', 'equippable_sockets'],
    sceneTags: ['prison', 'guard_tower', 'watchtower', 'tower', 'security', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'penitentiary_slate', options: ['penitentiary_slate', 'alcatraz_ochre', 'arctic_blackout'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        roofStyle: { type: 'select', group: 'structure', default: 'overhang_hip', options: ['overhang_hip', 'flat_bunker'] },
        hasSecurityRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Slate Watchtower',
            values: { colorway: 'penitentiary_slate', accentColor: '', towerHeight: 4.8, roofStyle: 'overhang_hip', hasSecurityRig: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bunker Post',
            values: { colorway: 'penitentiary_slate', accentColor: '', towerHeight: 3.8, roofStyle: 'flat_bunker', hasSecurityRig: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Alcatraz Spire',
            values: { colorway: 'alcatraz_ochre', accentColor: '', towerHeight: 5.8, roofStyle: 'overhang_hip', hasSecurityRig: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Searchlight Alert',
            values: { colorway: 'arctic_blackout', accentColor: '#FF9E2C', towerHeight: 4.8, roofStyle: 'flat_bunker', hasSecurityRig: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Clean Outpost',
            values: { colorway: 'alcatraz_ochre', accentColor: '#00E5FF', towerHeight: 5.3, roofStyle: 'overhang_hip', hasSecurityRig: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['prison_perimeter_wall', 'prison_cell_block', 'security_searchlight_post', 'armored_patrol_van'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeFlaredRoof, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['penitentiary_slate', 'alcatraz_ochre', 'arctic_blackout'], 'penitentiary_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.8, 4.8);
    const roofStyle = pick(options.roofStyle, ['overhang_hip', 'flat_bunker'], 'overhang_hip');
    const hasSecurityRig = options.hasSecurityRig !== undefined ? Boolean(options.hasSecurityRig) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasSecurityRig, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        penitentiary_slate: {
            concrete: '#828A94', concreteDark: '#5A626D', steel: '#3B424C',
            paint: '#4D5D6E', trim: '#D4A24C', hazard: '#E5A823',
            glow: '#FF9E2C', lens: '#FFF3D6', beacon: '#FF3B4E'
        },
        alcatraz_ochre: {
            concrete: '#9C9486', concreteDark: '#6E665A', steel: '#3A3E45',
            paint: '#7D4E3B', trim: '#D4A24C', hazard: '#E5A823',
            glow: '#FFAA33', lens: '#FFF6E0', beacon: '#FF3B4E'
        },
        arctic_blackout: {
            concrete: '#727C88', concreteDark: '#474F59', steel: '#2C313A',
            paint: '#333F4F', trim: '#B8C4D0', hazard: '#D99B26',
            glow: '#00E5FF', lens: '#E6FAFF', beacon: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.penitentiary_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftTaper = 0.84;
    const plinthH = 0.28 * S;
    const apronH = 0.14 * S;
    const shaftBaseY = plinthH + apronH - 0.02 * S;
    const shaftH = towerHeight * S;
    const deckY = shaftBaseY + shaftH - 0.06 * S;
    const deckH = 0.22 * S;
    const cabinBaseY = deckY + deckH - 0.02 * S;
    const cabinH = 1.72 * S;
    const roofBaseY = cabinBaseY + cabinH - 0.04 * S;
    const roofPadTopY = roofStyle === 'overhang_hip' ? roofBaseY + 0.96 * S : roofBaseY + 0.48 * S;

    const L = strictLayout({
        S,
        plinthW: 3.30 * S, plinthD: 3.30 * S, plinthH,
        apronW: 2.68 * S, apronD: 2.68 * S, apronH,
        shaftW: 1.96 * S, shaftD: 1.96 * S, shaftH, shaftBaseY, shaftTaper,
        deckW: 3.06 * S, deckD: 3.06 * S, deckH, deckY,
        railH: 0.92 * S,
        cabinW: 2.08 * S, cabinD: 2.08 * S, cabinH, cabinBaseY,
        parapetH: 0.68 * S,
        roofBaseY, roofW: 3.24 * S, roofD: 3.24 * S, pitchH: 0.88 * S, roofThick: 0.14 * S,
        roofPadTopY,
        turretYawY: roofPadTopY,
        trunnionH: 0.42 * S,
        drumLen: 0.68 * S,
        rDrum: 0.23 * S,
        rBollard: 0.085 * S,
        rBeacon: 0.08 * S,
        rTurntable: 0.42 * S
    });

    const evalShaftWidthAt = (yVal) => {
        const u = Math.max(0, Math.min(1, (yVal - L.shaftBaseY) / L.shaftH));
        return L.shaftW * (1 - (1 - L.shaftTaper) * u);
    };

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matConcreteDark = makeMat('mat_tower_concrete_dark', 'stone_mineral', { color: pal.concreteDark, roughness: 0.84, metalness: 0.04, weathering: 'subtle' });
    const matPaint = makeMat('mat_tower_paint', 'primary_surface', { color: pal.paint, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines' });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matTrim = makeMat('mat_tower_trim', 'secondary_trim', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.84 });
    const matHazard = makeMat('mat_tower_hazard', 'secondary_trim', { color: pal.hazard, roughness: 0.44, metalness: 0.10 });
    const matGlass = makeMat('mat_tower_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_tower_win_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matSearchLens = makeMat('mat_tower_search_lens', 'emissive_core', {
        color: pal.lens, roughness: 0.10, metalness: 0.06,
        emissive: pal.lens, emissiveIntensity: nightMode ? 2.10 : 0.35,
        dayEmissive: pal.lens, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.lens, nightEmissiveIntensity: 2.10
    });
    const matBeacon = makeMat('mat_tower_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.12, metalness: 0.05,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.85 : 0.30,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.85
    });

    const plaqueMat = makeCanvasDecal('mat_tower_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A3038';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 18;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(24, 24, w - 48, 54);
        ctx.fillStyle = '#1E2228';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESTRICTED AREA', w * 0.5, 52, w - 64);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 64px sans-serif';
        ctx.fillText('TOWER 04', w * 0.5, h * 0.62, w - 64);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX SECURITY', w * 0.5, h * 0.84, w - 64);
    }, { width: 512, height: 256, roughness: 0.38, metalness: 0.14 });

    const hazardDecalMat = makeCanvasDecal('mat_tower_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#E5A823';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#232830';
        for (let i = -h; i < w + h; i += 48) {
            ctx.beginPath();
            ctx.moveTo(i, 0);
            ctx.lineTo(i + 24, 0);
            ctx.lineTo(i - h + 24, h);
            ctx.lineTo(i - h, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E5A823';
        ctx.fillRect(36, 52, w - 72, h - 104);
        ctx.strokeStyle = '#232830';
        ctx.lineWidth = 10;
        ctx.strokeRect(36, 52, w - 72, h - 104);
        ctx.fillStyle = '#1A1E24';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, h * 0.5, w - 96);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.10 });

    const lensDecalMat = makeCanvasDecal('mat_tower_lens_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.48);
        grad.addColorStop(0, '#FFFFFF');
        grad.addColorStop(0.55, pal.lens);
        grad.addColorStop(1, '#B8C4D0');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 48, 56, 0.38)';
        ctx.lineWidth = 5;
        for (const rFrac of [0.18, 0.30, 0.40]) {
            ctx.beginPath();
            ctx.arc(cx, cy, w * rFrac, 0, Math.PI * 2);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.44, cy);
        ctx.lineTo(cx + w * 0.44, cy);
        ctx.moveTo(cx, cy - h * 0.44);
        ctx.lineTo(cx, cy + h * 0.44);
        ctx.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.12, metalness: 0.10,
        dayEmissive: pal.lens, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.lens, nightEmissiveIntensity: 1.65
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.penitentiary_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_concrete_dark) matByName.mat_tower_concrete_dark.color.set(p.concreteDark);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_paint) matByName.mat_tower_paint.color.set(p.paint);
        if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
        if (matByName.mat_tower_hazard) matByName.mat_tower_hazard.color.set(p.hazard);
        if (matByName.mat_tower_win_glow) {
            matByName.mat_tower_win_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_win_glow, g, 0.20);
            setNightEmissive(matByName.mat_tower_win_glow, g, 1.45);
        }
        if (matByName.mat_tower_search_lens) {
            matByName.mat_tower_search_lens.color.set(p.lens);
            setDayEmissive(matByName.mat_tower_search_lens, p.lens, 0.35);
            setNightEmissive(matByName.mat_tower_search_lens, p.lens, 2.10);
        }
        if (matByName.mat_tower_beacon) {
            matByName.mat_tower_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_tower_beacon, p.beacon, 0.30);
            setNightEmissive(matByName.mat_tower_beacon, p.beacon, 1.85);
        }
    });

    // ---- 1. Foundation Plinth, Stepped Apron & Clamped Corner Bollards ----
    const baseGroup = new THREE.Group();
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcreteDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseGroup.add(plinth);

    const apron = makeMesh('tower_base_apron', makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.05 * S, 2, 2.45), matConcrete);
    apron.position.set(0, L.plinthH + L.apronH * 0.5 - 0.01 * S, 0);
    animGroup.add(apron);

    const bollardOff = L.plinthW * 0.5 - 0.24 * S;
    const bollardGeo = new THREE.CylinderGeometry(L.rBollard * 0.88, L.rBollard, 0.44 * S, 8);
    const bollardBandGeo = new THREE.CylinderGeometry(L.rBollard * 0.94, L.rBollard * 0.94, 0.11 * S, 8);
    for (const [bi, bx, bz] of [
        [1, bollardOff, bollardOff],
        [2, -bollardOff, bollardOff],
        [3, bollardOff, -bollardOff],
        [4, -bollardOff, -bollardOff]
    ]) {
        const b = makeMesh(`plinth_bollard_${bi}`, bollardGeo, matSteel);
        b.position.set(bx, L.plinthH + 0.20 * S, bz);
        const bb = makeMesh(`plinth_bollard_band_${bi}`, bollardBandGeo, matHazard);
        bb.position.set(bx, L.plinthH + 0.30 * S, bz);
        animGroup.add(b, bb);
    }
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    // ---- 2. Tapered Concrete Shaft, Corner Buttresses, Belly Bands & Blast Door ----
    const shaftMesh = markNamedPart(makeMesh('tower_shaft', makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.08 * S, 2, 2.45, L.shaftTaper), matConcrete));
    shaftMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const buttressH = L.shaftH * 0.55;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, buttressH, 0.32 * S, 0.04 * S, 2, 2.5, 0.72));
    for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const buttress = makeMesh(`shaft_buttress_${ci}`, buttressGeo, matConcreteDark);
        buttress.position.set(sx * (L.shaftW * 0.44), L.shaftBaseY + buttressH * 0.5, sz * (L.shaftD * 0.44));
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    for (const [bi, frac] of [[1, 0.42], [2, 0.76]]) {
        const bandY = L.shaftBaseY + L.shaftH * frac;
        const bandW = evalShaftWidthAt(bandY) + 0.09 * S;
        const band = makeMesh(`shaft_steel_band_${bi}`, bakeConvexEdgeHighlight(makeRoundedBox(bandW, 0.16 * S, bandW, 0.03 * S, 2, 2.5)), matSteel);
        band.position.set(0, bandY, 0);
        animGroup.add(band);
    }

    const doorH = 1.62 * S;
    const doorW = 0.96 * S;
    const doorD = 0.24 * S;
    const doorBotY = L.shaftBaseY + 0.04 * S;
    const zWallAtDoorBot = evalShaftWidthAt(doorBotY) * 0.5;
    const doorCenterZ = zWallAtDoorBot + 0.08 * S;
    const doorFrame = markNamedPart(makeMesh('tower_blast_door_frame', makeRecessedPanel(doorW, doorH, doorD, 0.10 * S, 0.14 * S, 0.02 * S), matSteel));
    doorFrame.position.set(0, doorBotY + doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorLeaf = makeMesh('tower_blast_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(doorW - 0.24 * S, doorH - 0.24 * S, 0.06 * S, 0.015 * S, 1, 2.6)), matPaint);
    doorLeaf.position.set(0, doorBotY + doorH * 0.5, doorCenterZ - 0.02 * S);
    animGroup.add(doorLeaf);

    const doorBar = makeMesh('tower_door_lock_bar', makeRoundedBox(0.16 * S, 0.06 * S, 0.07 * S, 0.012 * S, 1, 2.6), matTrim);
    doorBar.position.set(0.24 * S, doorBotY + doorH * 0.48, doorCenterZ + 0.03 * S);
    animGroup.add(doorBar);

    const entryStep = makeMesh('tower_entry_step', makeRoundedBox(1.18 * S, 0.14 * S, 0.48 * S, 0.03 * S, 2, 2.5), matConcreteDark);
    entryStep.position.set(0, L.plinthH + 0.07 * S, zWallAtDoorBot + 0.26 * S);
    animGroup.add(entryStep);

    const plaqueY = doorBotY + doorH + 0.34 * S;
    const plaqueBoard = makeMesh('tower_sector_plaque_plate', makeRoundedBox(0.92 * S, 0.46 * S, 0.07 * S, 0.015 * S, 1, 2.6), matSteel);
    plaqueBoard.position.set(0, plaqueY, evalShaftWidthAt(plaqueY) * 0.5 + 0.03 * S);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('tower_sector_plaque', plaqueBoard, plaqueMat, [0.84 * S, 0.40 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const slitY = L.shaftBaseY + L.shaftH * 0.60;
    const slitWallHalf = evalShaftWidthAt(slitY) * 0.5;
    const slitFrameGeo = makeRecessedPanel(0.56 * S, 0.24 * S, 0.14 * S, 0.06 * S, 0.08 * S, 0.012 * S);
    const slitGlowGeo = makeRoundedBox(0.40 * S, 0.10 * S, 0.03 * S, 0.008 * S, 1, 2.6);
    for (const [si, sx, sz, ry] of [
        [1, 0, -(slitWallHalf + 0.03 * S), Math.PI],
        [2, slitWallHalf + 0.03 * S, 0, Math.PI * 0.5],
        [3, -(slitWallHalf + 0.03 * S), 0, -Math.PI * 0.5]
    ]) {
        const sf = makeMesh(`shaft_slit_frame_${si}`, slitFrameGeo, matSteel);
        sf.position.set(sx, slitY, sz);
        sf.rotation.y = ry;
        const sg = makeMesh(`shaft_slit_glow_${si}`, slitGlowGeo, matGlow, false);
        sg.position.set(sx + Math.sin(ry) * 0.015 * S, slitY, sz + Math.cos(ry) * 0.015 * S);
        sg.rotation.y = ry;
        animGroup.add(sf, sg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // ---- 3. Cantilevered Catwalk Deck, Corbel Brackets & Continuous Balustrade ----
    const deckMesh = markNamedPart(makeMesh('tower_catwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.5)), matConcreteDark));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const deckTrim = makeMesh('tower_catwalk_fascia', makeRoundedBox(L.deckW + 0.06 * S, 0.08 * S, L.deckD + 0.06 * S, 0.02 * S, 1, 2.6), matSteel);
    deckTrim.position.set(0, L.deckY + L.deckH - 0.05 * S, 0);
    animGroup.add(deckTrim);

    const topShaftHalf = evalShaftWidthAt(L.deckY - 0.72 * S) * 0.5;
    const corbelOuter = L.deckW * 0.44;
    for (const [ci, ax, az, bx, bz] of [
        [1, topShaftHalf - 0.04 * S, 0.52 * S, corbelOuter, 0.52 * S],
        [2, topShaftHalf - 0.04 * S, -0.52 * S, corbelOuter, -0.52 * S],
        [3, -(topShaftHalf - 0.04 * S), 0.52 * S, -corbelOuter, 0.52 * S],
        [4, -(topShaftHalf - 0.04 * S), -0.52 * S, -corbelOuter, -0.52 * S],
        [5, 0.52 * S, topShaftHalf - 0.04 * S, 0.52 * S, corbelOuter],
        [6, -0.52 * S, topShaftHalf - 0.04 * S, -0.52 * S, corbelOuter],
        [7, 0.52 * S, -(topShaftHalf - 0.04 * S), 0.52 * S, -corbelOuter],
        [8, -0.52 * S, -(topShaftHalf - 0.04 * S), -0.52 * S, -corbelOuter]
    ]) {
        makeStrutBetween(`deck_corbel_${ci}`, [ax, L.deckY - 0.74 * S, az], [bx, L.deckY + 0.04 * S, bz], 0.058 * S, matSteel, { parent: animGroup, embed: 0.04 * S });
    }

    const railOff = L.deckW * 0.5 - 0.10 * S;
    const railBaseY = L.deckY + L.deckH - 0.02 * S;
    const cornerPostGeo = makeRoundedBox(0.08 * S, L.railH, 0.08 * S, 0.015 * S, 1, 2.6);
    const midPostGeo = makeRoundedBox(0.052 * S, L.railH - 0.04 * S, 0.052 * S, 0.010 * S, 1, 2.6);
    for (const [pi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const post = makeMesh(`rail_corner_post_${pi}`, cornerPostGeo, matSteel);
        post.position.set(sx * railOff, railBaseY + L.railH * 0.5, sz * railOff);
        animGroup.add(post);
    }
    for (const [mi, mx, mz] of [
        [1, -0.62 * S, railOff], [2, 0.62 * S, railOff],
        [3, -0.62 * S, -railOff], [4, 0.62 * S, -railOff],
        [5, railOff, -0.62 * S], [6, railOff, 0.62 * S],
        [7, -railOff, -0.62 * S], [8, -railOff, 0.62 * S]
    ]) {
        const mp = makeMesh(`rail_baluster_${mi}`, midPostGeo, matSteel);
        mp.position.set(mx, railBaseY + (L.railH - 0.04 * S) * 0.5, mz);
        animGroup.add(mp);
    }
    cornerPostGeo.dispose();
    midPostGeo.dispose();

    const railSpan = railOff * 2 - 0.06 * S;
    const railXGeo = makeRoundedBox(railSpan, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.6);
    const railZGeo = makeRoundedBox(0.055 * S, 0.055 * S, railSpan, 0.012 * S, 1, 2.6);
    for (const [ri, yFrac] of [['top', 0.96], ['mid', 0.52]]) {
        const ry = railBaseY + L.railH * yFrac;
        for (const [si, sgn] of [['f', 1], ['b', -1]]) {
            const rx = makeMesh(`catwalk_rail_${ri}_${si}`, railXGeo, matSteel);
            rx.position.set(0, ry, sgn * railOff);
            animGroup.add(rx);
        }
        for (const [si, sgn] of [['l', 1], ['r', -1]]) {
            const rz = makeMesh(`catwalk_rail_${ri}_${si}`, railZGeo, matSteel);
            rz.position.set(sgn * railOff, ry - 0.012 * S, 0);
            animGroup.add(rz);
        }
    }
    railXGeo.dispose();
    railZGeo.dispose();

    // ---- 4. Armored Watchbox Cabin & 360-deg Observation Windows ----
    const cabinParapet = markNamedPart(makeMesh('watchbox_parapet', makeRoundedBox(L.cabinW, L.parapetH, L.cabinD, 0.06 * S, 2, 2.45), matPaint));
    cabinParapet.position.set(0, L.cabinBaseY + L.parapetH * 0.5, 0);
    animGroup.add(cabinParapet);

    const cabinCore = makeMesh('watchbox_core', makeRoundedBox(L.cabinW - 0.24 * S, L.cabinH - 0.16 * S, L.cabinD - 0.24 * S, 0.04 * S, 1, 2.5), matConcreteDark);
    cabinCore.position.set(0, L.cabinBaseY + L.cabinH * 0.5, 0);
    animGroup.add(cabinCore);

    const winBandH = 0.72 * S;
    const winBandY = L.cabinBaseY + L.parapetH + winBandH * 0.5 - 0.02 * S;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.cabinH, 0.24 * S, 0.03 * S, 2, 2.5));
    for (const [pi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const pil = makeMesh(`watchbox_pilaster_${pi}`, pilasterGeo, matSteel);
        pil.position.set(sx * (L.cabinW * 0.46), L.cabinBaseY + L.cabinH * 0.5, sz * (L.cabinD * 0.46));
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const glassGeo = makeRoundedBox(L.cabinW * 0.72, winBandH, 0.04 * S, 0.008 * S, 1, 2.6);
    const glowBackGeo = makeRoundedBox(L.cabinW * 0.66, winBandH * 0.78, 0.03 * S, 0.006 * S, 1, 2.6);
    const sillBandGeo = makeRoundedBox(L.cabinW * 0.76, 0.07 * S, 0.14 * S, 0.015 * S, 1, 2.6);
    for (const [wi, wx, wz, ry] of [
        [1, 0, L.cabinD * 0.48, 0],
        [2, 0, -L.cabinD * 0.48, Math.PI],
        [3, L.cabinW * 0.48, 0, Math.PI * 0.5],
        [4, -L.cabinW * 0.48, 0, -Math.PI * 0.5]
    ]) {
        const gPane = makeMesh(`watchbox_glass_${wi}`, glassGeo, matGlass, false);
        gPane.position.set(wx, winBandY, wz);
        gPane.rotation.y = ry;
        const gGlow = makeMesh(`watchbox_glow_${wi}`, glowBackGeo, matGlow, false);
        gGlow.position.set(wx - Math.sin(ry) * 0.06 * S, winBandY, wz - Math.cos(ry) * 0.06 * S);
        gGlow.rotation.y = ry;
        const sill = makeMesh(`watchbox_sill_${wi}`, sillBandGeo, matSteel);
        sill.position.set(wx + Math.sin(ry) * 0.02 * S, L.cabinBaseY + L.parapetH, wz + Math.cos(ry) * 0.02 * S);
        sill.rotation.y = ry;
        animGroup.add(gPane, gGlow, sill);
    }
    glassGeo.dispose();
    glowBackGeo.dispose();
    sillBandGeo.dispose();

    const cabinHeader = makeMesh('watchbox_header_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.cabinW + 0.14 * S, 0.34 * S, L.cabinD + 0.14 * S, 0.04 * S, 2, 2.5)), matSteel);
    cabinHeader.position.set(0, L.cabinBaseY + L.cabinH - 0.17 * S, 0);
    animGroup.add(cabinHeader);

    const rearHatch = makeMesh('watchbox_rear_hatch', makeRecessedPanel(0.68 * S, 0.88 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.012 * S), matSteel);
    rearHatch.position.set(0, L.cabinBaseY + 0.46 * S, -(L.cabinD * 0.5 + 0.02 * S));
    rearHatch.rotation.y = Math.PI;
    animGroup.add(rearHatch);

    // ---- 5. Roof Variants ('overhang_hip' vs 'flat_bunker') ----
    if (roofStyle === 'overhang_hip') {
        const flaredRoof = markNamedPart(makeMesh('watchbox_hip_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, 0.06 * S, { ridgeAxis: 'x' }), matPaint));
        flaredRoof.position.set(0, L.roofBaseY, 0);
        animGroup.add(flaredRoof);

        const roofCapPad = markNamedPart(makeMesh('watchbox_turret_pad', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.24 * S, 1.36 * S, 0.05 * S, 2, 2.5)), matSteel));
        roofCapPad.position.set(0, L.roofPadTopY - 0.12 * S, 0);
        animGroup.add(roofCapPad);
    } else {
        const bunkerSlab = markNamedPart(makeMesh('watchbox_bunker_roof', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.22 * S, 0.28 * S, L.roofD - 0.22 * S, 0.05 * S, 2, 2.5)), matConcreteDark));
        bunkerSlab.position.set(0, L.roofBaseY + 0.14 * S, 0);
        animGroup.add(bunkerSlab);

        const parapetEdge = (L.roofW - 0.22 * S) * 0.5 - 0.12 * S;
        const merlonGeo = makeRoundedBox(0.56 * S, 0.22 * S, 0.16 * S, 0.025 * S, 1, 2.6);
        for (const [mi, mx, mz, ry] of [
            [1, -0.72 * S, parapetEdge, 0], [2, 0.72 * S, parapetEdge, 0],
            [3, -0.72 * S, -parapetEdge, 0], [4, 0.72 * S, -parapetEdge, 0],
            [5, parapetEdge, -0.72 * S, Math.PI * 0.5], [6, parapetEdge, 0.72 * S, Math.PI * 0.5],
            [7, -parapetEdge, -0.72 * S, Math.PI * 0.5], [8, -parapetEdge, 0.72 * S, Math.PI * 0.5]
        ]) {
            const m = makeMesh(`bunker_merlon_${mi}`, merlonGeo, matConcrete);
            m.position.set(mx, L.roofBaseY + 0.36 * S, mz);
            m.rotation.y = ry;
            animGroup.add(m);
        }
        merlonGeo.dispose();

        const turretPlinth = markNamedPart(makeMesh('watchbox_turret_pad', new THREE.CylinderGeometry(L.rTurntable * 1.25, L.rTurntable * 1.38, 0.22 * S, 12), matSteel));
        turretPlinth.position.set(0, L.roofPadTopY - 0.11 * S, 0);
        animGroup.add(turretPlinth);
    }

    // ---- 6. 360-deg Rotating Searchlight Turret (rotary_mechanism) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretYawY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 4, spinAxis: 'y' }
    }));

    const turntableRing = makeMesh('searchlight_turntable', new THREE.CylinderGeometry(L.rTurntable, L.rTurntable * 1.08, 0.14 * S, 14), matSteel);
    turntableRing.position.set(0, 0.06 * S, 0);
    turretYawPivot.add(turntableRing);

    const yokeX = L.rDrum + 0.08 * S;
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.trunnionH + 0.08 * S, 0.16 * S, 0.02 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`searchlight_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matSteel);
        arm.position.set(sgn * yokeX, L.trunnionH * 0.5 + 0.06 * S, 0);
        turretYawPivot.add(arm);
    }
    yokeArmGeo.dispose();

    const counterWeight = makeMesh('searchlight_battery_pack', makeRoundedBox(0.36 * S, 0.22 * S, 0.24 * S, 0.03 * S, 2, 2.5), matPaint);
    counterWeight.position.set(0, 0.18 * S, -0.26 * S);
    turretYawPivot.add(counterWeight);

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionH, 0], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 35] }
    }));
    const searchlightAimOff = makeOffsetGroup(barrelPitchPivot, 'searchlight_aim_offset', { rot: [0.22, 0, 0] });

    const drumPts = [
        [0, -L.drumLen * 0.5],
        [L.rDrum * 0.68, -L.drumLen * 0.5],
        [L.rDrum * 0.88, -L.drumLen * 0.34],
        [L.rDrum, -L.drumLen * 0.15],
        [L.rDrum, L.drumLen * 0.38],
        [L.rDrum * 1.10, L.drumLen * 0.44],
        [L.rDrum * 1.10, L.drumLen * 0.50],
        [0, L.drumLen * 0.50]
    ];
    const drumMesh = markNamedPart(makeMesh('searchlight_drum', makeLatheProfile(drumPts, 16), matSteel));
    drumMesh.rotation.x = Math.PI * 0.5;
    searchlightAimOff.add(drumMesh);

    const lensGeo = new THREE.CylinderGeometry(L.rDrum * 0.94, L.rDrum * 0.94, 0.04 * S, 16);
    const lensMesh = markNamedPart(makeMesh('searchlight_lens', lensGeo, matSearchLens, false));
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(0, 0, L.drumLen * 0.50);
    searchlightAimOff.add(lensMesh);
    mountSurfaceDecal('searchlight_fresnel_reticle', lensMesh, lensDecalMat, [L.rDrum * 1.66, L.rDrum * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: searchlightAimOff
    });

    const hoodGeo = makeRoundedBox(L.rDrum * 2.1, 0.06 * S, 0.28 * S, 0.015 * S, 1, 2.6);
    const visorHood = makeMesh('searchlight_visor_hood', hoodGeo, matPaint);
    visorHood.position.set(0, L.rDrum * 1.02, L.drumLen * 0.44);
    searchlightAimOff.add(visorHood);

    const handleGeo = new THREE.CylinderGeometry(0.025 * S, 0.025 * S, 0.14 * S, 8);
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`searchlight_trunnion_knob_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matTrim);
        knob.rotation.z = Math.PI * 0.5;
        knob.position.set(sgn * (yokeX + 0.04 * S), 0, 0);
        searchlightAimOff.add(knob);
    }
    handleGeo.dispose();

    // ---- 7. Hero Asymmetric Security Rig (Transformer, Caged Ladder, PA Beacon, Razor Coils) ----
    if (hasSecurityRig) {
        const txY = L.shaftBaseY + 1.35 * S;
        const txWallX = evalShaftWidthAt(txY) * 0.5;
        const transformer = markNamedPart(makeMesh('tower_power_transformer', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.72 * S, 0.56 * S, 0.04 * S, 2, 2.5)), matPaint));
        transformer.position.set(txWallX + 0.18 * S, txY, -0.16 * S);
        animGroup.add(transformer);
        mountSurfaceDecal('transformer_hazard_label', transformer, hazardDecalMat, [0.42 * S, 0.42 * S], { face: '+x', surfaceOffset: 0.005 * S, parent: animGroup });

        makeStrutBetween('transformer_conduit', [txWallX + 0.18 * S, txY + 0.34 * S, -0.16 * S], [evalShaftWidthAt(L.deckY) * 0.5 + 0.18 * S, L.deckY + 0.04 * S, -0.16 * S], 0.036 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

        const ladBotZ = -(L.shaftD * 0.5 + 0.26 * S);
        const ladTopZ = -(evalShaftWidthAt(L.deckY) * 0.5 + 0.24 * S);
        const ladBotY = L.plinthH + 0.02 * S;
        const ladTopY = L.deckY + 0.06 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.24 * S, ladBotY, ladBotZ], [sgn * 0.24 * S, ladTopY, ladTopZ], 0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
        }
        const rungCount = Math.max(7, Math.round(L.shaftH / (0.48 * S)));
        for (let r = 1; r < rungCount; r++) {
            const u = r / rungCount;
            const ry = ladBotY + (ladTopY - ladBotY) * u;
            const rz = ladBotZ + (ladTopZ - ladBotZ) * u;
            makeStrutBetween(`ladder_rung_${r}`, [-0.24 * S, ry, rz], [0.24 * S, ry, rz], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
        }
        const hoopGeo = new THREE.TorusGeometry(0.32 * S, 0.022 * S, 6, 12, Math.PI);
        for (const [hi, u] of [[1, 0.42], [2, 0.64], [3, 0.84]]) {
            const hy = ladBotY + (ladTopY - ladBotY) * u;
            const hz = ladBotZ + (ladTopZ - ladBotZ) * u;
            const hoop = makeMesh(`ladder_cage_hoop_${hi}`, hoopGeo, matSteel);
            hoop.position.set(0, hy, hz - 0.04 * S);
            hoop.rotation.set(Math.PI * 0.5, 0, Math.PI);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const mastX = -railOff;
        const mastZ = railOff;
        const mastTopY = Math.min(L.roofBaseY - 0.14 * S, L.turretYawY - 0.22 * S);
        makeStrutBetween('pa_beacon_mast', [mastX, railBaseY + L.railH - 0.04 * S, mastZ], [mastX, mastTopY, mastZ], 0.036 * S, matSteel, { parent: animGroup, embed: 0.04 * S });

        const beaconBase = makeMesh('warning_beacon_base', new THREE.CylinderGeometry(L.rBeacon * 1.1, L.rBeacon * 1.25, 0.08 * S, 10), matSteel);
        beaconBase.position.set(mastX, mastTopY, mastZ);
        const beaconDome = markNamedPart(makeMesh('warning_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 10, 8), matBeacon, false));
        beaconDome.position.set(mastX, mastTopY + 0.07 * S, mastZ);
        animGroup.add(beaconBase, beaconDome);

        const hornPts = [[0, 0], [0.035 * S, 0], [0.055 * S, 0.08 * S], [0.13 * S, 0.24 * S], [0, 0.24 * S]];
        const hornGeo = makeLatheProfile(hornPts, 10);
        for (const [hi, ry] of [[1, 0.35], [2, -1.15]]) {
            const horn = makeMesh(`pa_speaker_horn_${hi}`, hornGeo, matTrim);
            horn.position.set(mastX, mastTopY - 0.26 * S, mastZ);
            horn.rotation.set(Math.PI * 0.5 + 0.18, 0, ry);
            animGroup.add(horn);
        }
        hornGeo.dispose();

        const coilGeo = new THREE.TorusGeometry(0.16 * S, 0.018 * S, 6, 12);
        for (const [ci, cx, cz, ry] of [
            [1, -0.78 * S, railOff + 0.08 * S, 0.25],
            [2, 0.0, railOff + 0.08 * S, -0.18],
            [3, 0.78 * S, railOff + 0.08 * S, 0.22],
            [4, railOff + 0.08 * S, 0.0, Math.PI * 0.5 + 0.15]
        ]) {
            const coil = makeMesh(`razor_wire_coil_${ci}`, coilGeo, matSteel);
            coil.position.set(cx, railBaseY + L.railH + 0.08 * S, cz);
            coil.rotation.y = ry;
            animGroup.add(coil);
        }
        coilGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, zWallAtDoorBot + 0.48 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofPadTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('turret_muzzle', searchlightAimOff, [0, 0, L.drumLen * 0.54], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, shaftMesh], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckMesh, cabinParapet, cabinHeader], { name: 'col_watchbox_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_searchlight_turret', type: 'sphere', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}