// Asset: farm_barn | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Classic Farm Barn with flared roof, X-braced sliding doors, hayloft hoist dormer, and asymmetric grain silo + cupola.
// Rig: static_diorama | Bottom-center pivot | 4-view polish (front_34, back_34, top_down, night).

export const meta = {
    id: 'farm_barn',
    name: 'Classic Farm Barn',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barn', 'farm', 'agriculture', 'rustic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_barn', options: ['crimson_barn', 'weathered_oak', 'meadow_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasSiloAndCupola: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Barn', values: { colorway: 'crimson_barn', accentColor: '', footprintWidth: 4.6, hasSiloAndCupola: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Hay Shed', values: { colorway: 'weathered_oak', accentColor: '', footprintWidth: 4.0, hasSiloAndCupola: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Barn', values: { colorway: 'crimson_barn', accentColor: '', footprintWidth: 5.2, hasSiloAndCupola: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Barn', values: { colorway: 'meadow_sage', accentColor: '#FF9E2C', footprintWidth: 4.3, hasSiloAndCupola: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Open Timber Barn', values: { colorway: 'weathered_oak', accentColor: '#FFBE42', footprintWidth: 4.9, hasSiloAndCupola: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_windmill', 'farm_tractor', 'hay_bale_stack', 'wooden_farm_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_barn', 'weathered_oak', 'meadow_sage'], 'crimson_barn');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasSiloAndCupola = options.hasSiloAndCupola !== undefined ? Boolean(options.hasSiloAndCupola) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSiloAndCupola, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_barn: { wall: '#B83434', trim: '#F4ECE0', stone: '#7A808A', roof: '#3D4856', silo: '#C8CFD6', siloRoof: '#525C68', glow: '#FF9E2C' },
        weathered_oak: { wall: '#8F603B', trim: '#EFE3CE', stone: '#757B84', roof: '#4A3C34', silo: '#C2B8A8', siloRoof: '#5C5048', glow: '#FFAD3B' },
        meadow_sage: { wall: '#4B7A5A', trim: '#F5EFE2', stone: '#707A76', roof: '#364958', silo: '#C4CEC8', siloRoof: '#485A66', glow: '#FFBE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_barn;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rSilo = 0.70 * S;
    const siloOffsetX = footprintWidth * 0.5 * S + 0.54 * S;
    const plinthW = hasSiloAndCupola ? (footprintWidth + 3.1) * S : (footprintWidth + 1.5) * S;
    const plinthShiftX = hasSiloAndCupola ? 0.55 * S : 0;

    const L = strictLayout({
        S,
        plinthW,
        plinthH: 0.24 * S,
        plinthD: 5.3 * S,
        plinthShiftX,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.7 * S,
        roofW: (footprintWidth + 0.90) * S,
        roofD: 4.55 * S,
        pitchH: 1.95 * S,
        roofThick: 0.16 * S,
        roofSag: 0.09 * S,
        rSilo,
        siloX: siloOffsetX,
        siloZ: -0.38 * S,
        siloH: 4.15 * S,
        wallTaper: roleProfile.wallTaper ? clamp(roleProfile.wallTaper, 0.90, 0.95, 0.94) : 0.94
    });

    const matWall = makeMat('mat_barn_wall', 'wood_natural', { color: pal.wall, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matTrim = makeMat('mat_barn_trim', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.02 });
    const matStone = makeMat('mat_barn_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_barn_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles' });
    const matSilo = makeMat('mat_barn_silo', 'primary_surface', { color: pal.silo, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines' });
    const matSiloRoof = makeMat('mat_barn_silo_roof', 'secondary_trim', { color: pal.siloRoof, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78 });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_barn_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matHay = makeMat('mat_barn_hay', 'wood_natural', { color: '#D9A74A', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
    const matDarkWood = makeMat('mat_barn_dark_wood', 'wood_natural', { color: '#6E4726', roughness: 0.78, metalness: 0.02 });
    const matGrass = makeMat('mat_barn_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_barn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const barnStarMat = makeCanvasDecal('mat_barn_star_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44, rInner = w * 0.18;
        ctx2d.fillStyle = '#2B241E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F4ECE0';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? rOuter * 0.86 : rInner;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.20, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_barn;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_wall) matByName.mat_barn_wall.color.set(p.wall);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_stone) matByName.mat_barn_stone.color.set(p.stone);
        if (matByName.mat_barn_roof) matByName.mat_barn_roof.color.set(p.roof);
        if (matByName.mat_barn_silo) matByName.mat_barn_silo.color.set(p.silo);
        if (matByName.mat_barn_silo_roof) matByName.mat_barn_silo_roof.color.set(p.siloRoof);
        if (matByName.mat_barn_glow) {
            matByName.mat_barn_glow.color.set(g);
            setDayEmissive(matByName.mat_barn_glow, g, 0.22);
            setNightEmissive(matByName.mat_barn_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('barn_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(L.plinthShiftX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const grassCapH = 0.07 * S;
    const grassCap = makeMesh('barn_plinth_grass', makeRoundedBox(L.plinthW - 0.16 * S, grassCapH, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.4), matGrass);
    grassCap.position.set(L.plinthShiftX, L.plinthH + grassCapH * 0.5 - 0.015 * S, 0);
    animGroup.add(grassCap);

    const deckY = L.plinthH + grassCapH - 0.015 * S;
    const entryApron = makeMesh('barn_entry_apron', makeRoundedBox(2.15 * S, 0.05 * S, 0.85 * S, 0.02 * S, 1, 2.5), matStone);
    entryApron.position.set(0, deckY + 0.015 * S, L.wallD * 0.5 + 0.34 * S);
    animGroup.add(entryApron);

    const wallBaseY = deckY - 0.02 * S;
    const wallMesh = markNamedPart(makeMesh('barn_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matWall));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoH = 0.52 * S;
    const stoneDado = makeMesh('barn_stone_dado', makeRoundedBox(L.wallW + 0.08 * S, dadoH, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matStone);
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(stoneDado);

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.02 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`barn_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
            post.position.set(sx * (L.wallW * 0.48), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.48));
            animGroup.add(post);
        }
    }
    cornerGeo.dispose();

    const beltY = wallBaseY + dadoH + 0.04 * S;
    const beltTrim = makeMesh('barn_dado_cap_trim', makeRoundedBox(L.wallW + 0.12 * S, 0.08 * S, L.wallD + 0.12 * S, 0.02 * S, 1, 2.5), matTrim);
    beltTrim.position.set(0, beltY, 0);
    animGroup.add(beltTrim);

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('barn_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('barn_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.07 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 10; k++) {
        const gz = -gHalfD + (k / 10) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gMesh = makeMesh(`barn_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWall);
        gMesh.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(gMesh);

        const vent = makeMesh(`barn_gable_vent_${sgn > 0 ? 'l' : 'r'}`, makeRecessedPanel(0.18 * S, 0.52 * S, 0.52 * S, 0.06 * S, 0.08 * S, 0.015 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        vent.position.set(sgn * (L.wallW * 0.44 + 0.08 * S), roofBaseY + L.pitchH * 0.56, 0);
        animGroup.add(vent);
    }
    gableGeo.dispose();

    const doorW = 1.72 * S, doorH = 1.92 * S;
    const doorZ = L.wallD * 0.5 + 0.03 * S;
    const doorFrame = markNamedPart(makeMesh('barn_front_door_frame', makeRecessedPanel(doorW + 0.22 * S, doorH + 0.16 * S, 0.24 * S, 0.11 * S, 0.18 * S, 0.02 * S), matTrim));
    doorFrame.position.set(0, wallBaseY + (doorH + 0.16 * S) * 0.5, doorZ);
    animGroup.add(doorFrame);

    const doorPanelW = doorW * 0.46, doorPanelH = doorH - 0.08 * S;
    const panelGeo = makeRoundedBox(doorPanelW, doorPanelH, 0.08 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const px = sgn * (doorPanelW * 0.52);
        const py = wallBaseY + doorPanelH * 0.5 + 0.04 * S;
        const pz = doorZ + 0.08 * S;
        const panel = markNamedPart(makeMesh(`barn_door_panel_${sgn > 0 ? 'l' : 'r'}`, panelGeo, matWall));
        panel.position.set(px, py, pz);
        animGroup.add(panel);

        const frameTop = makeMesh(`barn_door_rail_top_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(doorPanelW + 0.02 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.5), matTrim);
        frameTop.position.set(px, py + doorPanelH * 0.46, pz + 0.045 * S);
        const frameBot = makeMesh(`barn_door_rail_bot_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(doorPanelW + 0.02 * S, 0.09 * S, 0.03 * S, 0.01 * S, 1, 2.5), matTrim);
        frameBot.position.set(px, py - doorPanelH * 0.46, pz + 0.045 * S);
        animGroup.add(frameTop, frameBot);

        const bx = doorPanelW * 0.38, by = doorPanelH * 0.38;
        makeStrutBetween(`barn_door_x1_${sgn > 0 ? 'l' : 'r'}`, [px - bx, py - by, pz + 0.052 * S], [px + bx, py + by, pz + 0.052 * S], 0.034 * S, matTrim, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween(`barn_door_x2_${sgn > 0 ? 'l' : 'r'}`, [px - bx, py + by, pz + 0.068 * S], [px + bx, py - by, pz + 0.068 * S], 0.034 * S, matTrim, { parent: animGroup, embed: 0.01 * S });

        const handle = makeMesh(`barn_door_handle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.04 * S, 0.22 * S, 0.06 * S, 0.012 * S, 1, 2.5), matIron);
        handle.position.set(px - sgn * (doorPanelW * 0.36), py - 0.05 * S, pz + 0.07 * S);
        animGroup.add(handle);
    }
    panelGeo.dispose();

    const trackRail = makeMesh('barn_door_track_rail', bakeConvexEdgeHighlight(makeRoundedBox(doorW + 0.95 * S, 0.07 * S, 0.08 * S, 0.015 * S, 1, 2.5)), matIron);
    trackRail.position.set(0, wallBaseY + doorH + 0.20 * S, doorZ + 0.13 * S);
    animGroup.add(trackRail);

    const rollerGeo = makeLatheProfile([[0, -0.025 * S], [0.065 * S, -0.025 * S], [0.065 * S, 0.025 * S], [0, 0.025 * S]], 12);
    rollerGeo.rotateX(Math.PI * 0.5);
    for (const rx of [-0.62 * S, -0.22 * S, 0.22 * S, 0.62 * S]) {
        const roller = makeMesh(`barn_door_roller_${rx > 0 ? 'l' : 'r'}_${Math.abs(rx) > 0.4 * S ? 'out' : 'in'}`, rollerGeo, matIron);
        roller.position.set(rx, wallBaseY + doorH + 0.22 * S, doorZ + 0.15 * S);
        animGroup.add(roller);
    }
    rollerGeo.dispose();

    const dormerY = roofBaseY + 0.58 * S;
    const dormerZ = L.wallD * 0.36;
    const dormerBody = markNamedPart(makeMesh('barn_hayloft_dormer', makeRoundedBox(1.36 * S, 1.12 * S, 1.18 * S, 0.05 * S, 2, 2.45), matWall));
    dormerBody.position.set(0, dormerY, dormerZ);
    animGroup.add(dormerBody);

    const dormerRoof = makeMesh('barn_dormer_roof', makeFlaredRoof(1.74 * S, 0.56 * S, 1.44 * S, 0.12 * S, 0.04 * S, { ridgeAxis: 'z' }), matRoof);
    dormerRoof.position.set(0, dormerY + 0.50 * S, dormerZ + 0.06 * S);
    animGroup.add(dormerRoof);

    const loftFrame = makeMesh('barn_hayloft_frame', makeRecessedPanel(0.84 * S, 0.78 * S, 0.16 * S, 0.08 * S, 0.10 * S, 0.015 * S), matTrim);
    loftFrame.position.set(0, dormerY - 0.04 * S, dormerZ + 0.56 * S);
    const loftGlass = makeMesh('barn_hayloft_glow', makeRoundedBox(0.64 * S, 0.58 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    loftGlass.position.set(0, dormerY - 0.04 * S, dormerZ + 0.57 * S);
    animGroup.add(loftFrame, loftGlass);

    const hoistBeam = markNamedPart(makeMesh('barn_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.88 * S, 0.025 * S, 1, 2.5)), matDarkWood));
    hoistBeam.position.set(0, dormerY + 0.74 * S, dormerZ + 0.72 * S);
    animGroup.add(hoistBeam);

    const rPulley = 0.10 * S;
    const pulleyWheel = makeMesh('barn_hoist_pulley', makeLatheProfile([[0, -0.03 * S], [rPulley, -0.03 * S], [rPulley, 0.03 * S], [0, 0.03 * S]], 12), matIron);
    pulleyWheel.rotation.z = Math.PI * 0.5;
    pulleyWheel.position.set(0, dormerY + 0.56 * S, dormerZ + 1.02 * S);
    animGroup.add(pulleyWheel);
    makeStrutBetween('barn_hoist_hanger', [0, dormerY + 0.72 * S, dormerZ + 1.02 * S], [0, dormerY + 0.56 * S, dormerZ + 1.02 * S], 0.02 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const plaqueD = 0.52 * S;
    const starPlaque = makeMesh('barn_star_plaque', makeLatheProfile([[0, -0.025 * S], [plaqueD * 0.5, -0.025 * S], [plaqueD * 0.5, 0.025 * S], [0, 0.025 * S]], 20), matDarkWood);
    starPlaque.rotation.x = Math.PI * 0.5;
    starPlaque.position.set(0, wallBaseY + doorH + 0.56 * S, doorZ + 0.06 * S);
    animGroup.add(starPlaque);
    mountSurfaceDecal('barn_star_medallion', starPlaque, barnStarMat, [plaqueD * 0.90, plaqueD * 0.90], { face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup });

    const lanternY = wallBaseY + doorH + 0.36 * S;
    const lanternX = -0.96 * S;
    makeStrutBetween('barn_lantern_arm', [lanternX, lanternY, doorZ - 0.02 * S], [lanternX, lanternY + 0.06 * S, doorZ + 0.34 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternShade = makeMesh('barn_lantern_shade', makeLatheProfile([[0, 0.08 * S], [0.05 * S, 0.07 * S], [0.14 * S, 0], [0, 0]], 12), matIron);
    lanternShade.position.set(lanternX, lanternY - 0.02 * S, doorZ + 0.34 * S);
    const lanternBulb = makeMesh('barn_lantern_bulb', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matGlow, false);
    lanternBulb.position.set(lanternX, lanternY - 0.06 * S, doorZ + 0.34 * S);
    animGroup.add(lanternShade, lanternBulb);

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.16 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.88 * S, 0.08 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const mullionVGeo = makeRoundedBox(0.045 * S, 0.58 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const mullionHGeo = makeRoundedBox(0.54 * S, 0.045 * S, 0.03 * S, 0.008 * S, 1, 2.5);
    const winY = wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winSpecs = [
        [1, -L.wallW * 0.32, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, L.wallW * 0.32, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, -L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.28, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.55 * S, -Math.PI * 0.5, -slopeX],
        [6, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), -0.75 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const wf = makeMesh(`barn_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barn_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, winY, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const mv = makeMesh(`barn_win_mullion_v_${wi}`, mullionVGeo, matTrim);
        mv.position.set(wx + nx * 0.048 * S, winY, wz + nz * 0.048 * S);
        mv.rotation.set(0, ry, 0);
        mv.rotateX(tilt);
        const mh = makeMesh(`barn_win_mullion_h_${wi}`, mullionHGeo, matTrim);
        mh.position.set(wx + nx * 0.060 * S, winY, wz + nz * 0.060 * S);
        mh.rotation.set(0, ry, 0);
        mh.rotateX(tilt);
        const ws = makeMesh(`barn_win_sill_${wi}`, sillGeo, matTrim);
        ws.position.set(wx + nx * 0.04 * S, winY - 0.42 * S, wz + nz * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, mv, mh, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); mullionVGeo.dispose(); mullionHGeo.dispose();

    const backDoor = makeMesh('barn_back_door', makeRecessedPanel(0.92 * S, 1.56 * S, 0.20 * S, 0.09 * S, 0.14 * S, 0.018 * S), matDarkWood);
    backDoor.position.set(0, wallBaseY + 0.78 * S, -(L.wallD * 0.5 + 0.02 * S));
    backDoor.rotation.y = Math.PI;
    animGroup.add(backDoor);

    const hayBaleGeo = makeRoundedBox(0.84 * S, 0.46 * S, 0.52 * S, 0.06 * S, 2, 2.35);
    const twineGeo = makeRoundedBox(0.04 * S, 0.48 * S, 0.54 * S, 0.01 * S, 1, 2.5);
    const hayX = -(L.wallW * 0.34);
    const hayZ = L.wallD * 0.5 + 0.36 * S;
    for (const [bi, bx, by, bz, ry] of [
        [1, hayX, deckY + 0.22 * S, hayZ, 0.08],
        [2, hayX + 0.12 * S, deckY + 0.65 * S, hayZ - 0.04 * S, -0.14]
    ]) {
        const bale = markNamedPart(makeMesh(`barn_hay_bale_${bi}`, hayBaleGeo, matHay));
        bale.position.set(bx, by, bz);
        bale.rotation.y = ry;
        animGroup.add(bale);
        for (const tx of [-0.22 * S, 0.22 * S]) {
            const twine = makeMesh(`barn_hay_twine_${bi}_${tx > 0 ? 'l' : 'r'}`, twineGeo, matDarkWood);
            twine.position.set(bx + Math.cos(ry) * tx, by, bz - Math.sin(ry) * tx);
            twine.rotation.y = ry;
            animGroup.add(twine);
        }
    }
    hayBaleGeo.dispose(); twineGeo.dispose();

    const rBarrel = 0.24 * S;
    const barrelH = 0.64 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.84, 0], [rBarrel, barrelH * 0.35],
        [rBarrel, barrelH * 0.65], [rBarrel * 0.84, barrelH], [0, barrelH]
    ], 16);
    const barrelX = L.wallW * 0.34;
    const barrelZ = L.wallD * 0.5 + 0.36 * S;
    const barrelMesh = makeMesh('barn_wooden_barrel', barrelGeo, matDarkWood);
    barrelMesh.position.set(barrelX, deckY - 0.01 * S, barrelZ);
    animGroup.add(barrelMesh);

    const hoopGeo = makeLatheProfile([[0, 0], [rBarrel + 0.014 * S, 0], [rBarrel + 0.014 * S, 0.045 * S], [0, 0.045 * S]], 16);
    for (const [hi, hy] of [[1, 0.16 * S], [2, 0.44 * S]]) {
        const hoop = makeMesh(`barn_barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(barrelX, deckY + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const bushGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.1 });
    for (const [bi, bx, bz] of [
        [1, -(L.wallW * 0.5 + 0.26 * S), L.wallD * 0.32],
        [2, -(L.wallW * 0.46), -(L.wallD * 0.5 + 0.26 * S)]
    ]) {
        const bush = makeMesh(`barn_shrub_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, deckY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    let siloMesh = null;
    if (hasSiloAndCupola) {
        const siloBaseH = 0.44 * S;
        const siloBase = makeMesh('barn_silo_base', makeLatheProfile([
            [0, 0], [L.rSilo + 0.08 * S, 0], [L.rSilo + 0.08 * S, siloBaseH], [0, siloBaseH]
        ], 20), matStone);
        siloBase.position.set(L.siloX, deckY - 0.02 * S, L.siloZ);
        animGroup.add(siloBase);

        const siloTowerGeo = makeLatheProfile([
            [0, 0], [L.rSilo, 0], [L.rSilo * 0.98, L.siloH], [0, L.siloH]
        ], 20);
        siloMesh = markNamedPart(makeMesh('barn_grain_silo', siloTowerGeo, matSilo));
        siloMesh.position.set(L.siloX, deckY + siloBaseH - 0.04 * S, L.siloZ);
        animGroup.add(siloMesh);

        const siloHoopGeo = makeLatheProfile([[0, 0], [L.rSilo + 0.026 * S, 0], [L.rSilo + 0.026 * S, 0.06 * S], [0, 0.06 * S]], 20);
        for (let hi = 0; hi < 4; hi++) {
            const hy = deckY + siloBaseH + 0.55 * S + hi * 0.95 * S;
            const sh = makeMesh(`barn_silo_hoop_${hi + 1}`, siloHoopGeo, matIron);
            sh.position.set(L.siloX, hy, L.siloZ);
            animGroup.add(sh);
        }
        siloHoopGeo.dispose();

        const siloRoofY = deckY + siloBaseH + L.siloH - 0.08 * S;
        const siloCapH = 1.05 * S;
        const siloRoof = markNamedPart(makeMesh('barn_silo_dome_roof', makeLatheProfile([
            [0, 0], [L.rSilo + 0.14 * S, 0], [L.rSilo + 0.12 * S, 0.10 * S],
            [L.rSilo * 0.78, siloCapH * 0.52], [L.rSilo * 0.36, siloCapH * 0.86], [0, siloCapH]
        ], 20), matSiloRoof));
        siloRoof.position.set(L.siloX, siloRoofY, L.siloZ);
        animGroup.add(siloRoof);

        const siloFinial = makeMesh('barn_silo_finial', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.01 }), matBrass);
        siloFinial.position.set(L.siloX, siloRoofY + siloCapH + 0.06 * S, L.siloZ);
        animGroup.add(siloFinial);

        const chute = makeMesh('barn_silo_chute', makeRoundedBox(0.74 * S, 0.72 * S, 0.68 * S, 0.04 * S, 2, 2.4), matWall);
        chute.position.set(L.wallW * 0.5 + 0.16 * S, wallBaseY + 1.55 * S, L.siloZ);
        animGroup.add(chute);

        const ladZ = L.siloZ + L.rSilo + 0.07 * S;
        const ladBotY = deckY + 0.36 * S;
        const ladTopY = siloRoofY - 0.12 * S;
        for (const sgn of [-1, 1]) {
            const lx = L.siloX + sgn * 0.14 * S;
            makeStrutBetween(`barn_silo_ladder_rail_${sgn > 0 ? 'l' : 'r'}`, [lx, ladBotY, ladZ], [lx, ladTopY, ladZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`barn_silo_ladder_standoff_${sgn > 0 ? 'l' : 'r'}`, [lx, ladTopY - 0.15 * S, ladZ], [lx, ladTopY - 0.15 * S, L.siloZ + L.rSilo - 0.04 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        for (let ri = 0; ri < 7; ri++) {
            const ry = ladBotY + 0.28 * S + ri * ((ladTopY - ladBotY - 0.45 * S) / 6);
            makeStrutBetween(`barn_silo_ladder_rung_${ri + 1}`, [L.siloX - 0.14 * S, ry, ladZ], [L.siloX + 0.14 * S, ry, ladZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const cupY = roofBaseY + L.pitchH + 0.02 * S;
        const cupBase = markNamedPart(makeMesh('barn_cupola_base', makeRoundedBox(0.88 * S, 0.74 * S, 0.88 * S, 0.04 * S, 2, 2.45), matTrim));
        cupBase.position.set(0, cupY + 0.28 * S, 0);
        animGroup.add(cupBase);

        for (const sz of [-1, 1]) {
            const cupVent = makeMesh(`barn_cupola_vent_${sz > 0 ? 'f' : 'b'}`, makeRecessedPanel(0.52 * S, 0.38 * S, 0.12 * S, 0.05 * S, 0.06 * S, 0.012 * S), matDarkWood);
            cupVent.position.set(0, cupY + 0.34 * S, sz * 0.42 * S);
            if (sz < 0) cupVent.rotation.y = Math.PI;
            animGroup.add(cupVent);
        }

        const cupRoof = makeMesh('barn_cupola_roof', makeFlaredRoof(1.18 * S, 0.52 * S, 1.18 * S, 0.10 * S, 0.04 * S, { ridgeAxis: 'x' }), matRoof);
        cupRoof.position.set(0, cupY + 0.62 * S, 0);
        animGroup.add(cupRoof);

        const vaneBaseY = cupY + 1.12 * S;
        makeStrutBetween('barn_weathervane_rod', [0, vaneBaseY - 0.08 * S, 0], [0, vaneBaseY + 0.56 * S, 0], 0.022 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('barn_weathervane_cross_x', [-0.22 * S, vaneBaseY + 0.26 * S, 0], [0.22 * S, vaneBaseY + 0.26 * S, 0], 0.015 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('barn_weathervane_cross_z', [0, vaneBaseY + 0.26 * S, -0.22 * S], [0, vaneBaseY + 0.26 * S, 0.22 * S], 0.015 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween('barn_weathervane_arrow', [-0.30 * S, vaneBaseY + 0.46 * S, 0], [0.32 * S, vaneBaseY + 0.46 * S, 0], 0.018 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    }

    addSocket('front_entry', animGroup, [0, deckY, L.wallD * 0.5 + 0.40 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, hasSiloAndCupola ? roofBaseY + L.pitchH + 1.72 * S : roofBaseY + L.pitchH + 0.20 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [-0.96 * S, wallBaseY + doorH + 0.36 * S, doorZ + 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth, wallMesh, roofMesh], { name: 'col_barn_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (siloMesh) {
        addAutoCollider(siloMesh, { name: 'col_barn_silo', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}