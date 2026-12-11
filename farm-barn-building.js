// Asset: farm_barn_building | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (Standalone Farm Barn Diorama) | Rig: static_diorama
// Features: Tapered barn walls, flared gambrel/gable roof + cupola, recessed X-braced double doors, optional grain silo + hayloft hoist

export const meta = {
    id: 'farm_barn_building',
    name: 'Stylized Farm Barn',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'barn', 'farm', 'agriculture', 'silo', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'harvest_ochre', 'meadow_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 5.0, min: 4.2, max: 5.8, step: 0.4 },
        hasSiloAndLoftHoist: { type: 'boolean', group: 'structure', default: true },
        roofStyle: { type: 'select', group: 'structure', default: 'gambrel', options: ['gambrel', 'gable'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Red Barn', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 5.0, hasSiloAndLoftHoist: true, roofStyle: 'gambrel', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Timber Shed', values: { colorway: 'harvest_ochre', accentColor: '', footprintWidth: 4.2, hasSiloAndLoftHoist: false, roofStyle: 'gable', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Homestead Barn', values: { colorway: 'classic_red', accentColor: '', footprintWidth: 5.8, hasSiloAndLoftHoist: true, roofStyle: 'gambrel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Evening Lantern Barn', values: { colorway: 'meadow_sage', accentColor: '#FF9E2C', footprintWidth: 5.0, hasSiloAndLoftHoist: true, roofStyle: 'gable', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Gambrel Barn', values: { colorway: 'harvest_ochre', accentColor: '#FFB84D', footprintWidth: 5.4, hasSiloAndLoftHoist: false, roofStyle: 'gambrel', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farm_windmill_tower', 'farm_wooden_tractor', 'farm_hay_wagon', 'farm_crop_plot_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'harvest_ochre', 'meadow_sage'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.8, 5.0);
    const hasSiloAndLoftHoist = options.hasSiloAndLoftHoist !== undefined ? Boolean(options.hasSiloAndLoftHoist) : true;
    const roofStyle = pick(options.roofStyle, ['gambrel', 'gable'], 'gambrel');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasSiloAndLoftHoist, roofStyle, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_red: { siding: '#B83A36', trim: '#F4ECE0', timber: '#6E4726', stone: '#7A828E', roof: '#465463', silo: '#C8BFA8', glow: '#FF9E2C' },
        harvest_ochre: { siding: '#C48336', trim: '#F6EFE2', timber: '#5E3D22', stone: '#7C7A72', roof: '#4B4643', silo: '#C2B89F', glow: '#FFB84D' },
        meadow_sage: { siding: '#4E7A5B', trim: '#F2EFE6', timber: '#634328', stone: '#737D7A', roof: '#3E5058', silo: '#C4C8BE', glow: '#FFAD3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.8 * S;
    const wallH = 2.65 * S;
    const rSilo = 0.82 * S;
    const siloGapX = hasSiloAndLoftHoist ? (rSilo * 2 + 0.55 * S) : 0;

    const L = strictLayout({
        S,
        wallW,
        wallD,
        wallH,
        wallTaper: clamp(roleProfile.wallTaper, 0.90, 0.95, 0.94),
        plinthW: wallW + 1.35 * S + siloGapX,
        plinthH: 0.26 * S,
        plinthD: wallD + 1.55 * S,
        barnOffsetX: hasSiloAndLoftHoist ? siloGapX * 0.36 : 0,
        roofW: wallW + 0.92 * S,
        roofD: wallD + 0.96 * S,
        pitchH: (roofStyle === 'gambrel' ? 2.10 : 1.78) * S,
        roofThick: 0.16 * S,
        roofSag: (roofStyle === 'gambrel' ? 0.14 : 0.08) * S,
        rSilo,
        siloH: 4.35 * S,
        hasSiloAndLoftHoist
    });

    const matSiding = makeMat('mat_barn_siding', 'primary_surface', { color: pal.siding, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matTrim = makeMat('mat_barn_trim', 'secondary_trim', { color: pal.trim, roughness: 0.64, metalness: 0.02, microKind: 'wood' });
    const matTimber = makeMat('mat_barn_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02 });
    const matStone = makeMat('mat_barn_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_barn_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.12, microKind: 'roof_tiles' });
    const matSilo = makeMat('mat_barn_silo_stave', 'stone_mineral', { color: pal.silo, roughness: 0.82, metalness: 0.04, microKind: 'stone' });
    const matMetal = makeMat('mat_barn_galv_metal', 'metal_hardware', { color: '#AEB9C4', roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86 });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matHay = makeMat('mat_barn_hay', 'cloth_accent', { color: '#E0B44C', roughness: 0.86, metalness: 0.01, microKind: 'woven_basket' });
    const matGrass = makeMat('mat_barn_grass', 'primary_surface', { color: '#56A846', roughness: 0.84, metalness: 0.02 });
    const matGlow = makeMat('mat_barn_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_siding) matByName.mat_barn_siding.color.set(p.siding);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_timber) matByName.mat_barn_timber.color.set(p.timber);
        if (matByName.mat_barn_stone) matByName.mat_barn_stone.color.set(p.stone);
        if (matByName.mat_barn_roof) matByName.mat_barn_roof.color.set(p.roof);
        if (matByName.mat_barn_silo_stave) matByName.mat_barn_silo_stave.color.set(p.silo);
        if (matByName.mat_barn_window_glow) {
            matByName.mat_barn_window_glow.color.set(g);
            setDayEmissive(matByName.mat_barn_window_glow, g, 0.20);
            setNightEmissive(matByName.mat_barn_window_glow, g, 1.45);
        }
    });

    const bx = L.barnOffsetX;
    const plinth = markNamedPart(makeMesh('barn_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = makeMesh('barn_turf_pad', makeRoundedBox(L.plinthW - 0.16 * S, 0.06 * S, L.plinthD - 0.16 * S, 0.025 * S, 2, 2.5), matGrass);
    turfPad.position.set(0, L.plinthH + 0.015 * S, 0);
    animGroup.add(turfPad);

    const wallBaseY = L.plinthH + 0.01 * S;
    const wallMesh = markNamedPart(makeMesh('barn_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matSiding));
    wallMesh.position.set(bx, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const stoneDado = makeMesh('barn_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, 0.52 * S, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    stoneDado.position.set(bx, wallBaseY + 0.26 * S, 0);
    animGroup.add(stoneDado);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`barn_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTrim);
            p.position.set(bx + sx * (L.wallW * 0.485), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.485));
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('barn_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(bx, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('barn_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTrim);
    ridgeBeam.position.set(bx, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.47;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.47, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`barn_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matSiding);
        g.position.set(bx + sgn * (L.wallW * 0.455), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    if (roofStyle === 'gambrel') {
        const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.16 * S, 0.34 * S, 0.03 * S, 2, 2.4));
        for (const sz of [-1, 1]) {
            const sk = makeMesh(`barn_gambrel_eave_${sz > 0 ? 'f' : 'b'}`, skirtGeo, matTrim);
            sk.position.set(bx, roofBaseY + 0.10 * S, sz * (L.roofD * 0.47));
            sk.rotation.x = sz * 0.42;
            animGroup.add(sk);
        }
        skirtGeo.dispose();

        const cupY = roofBaseY + L.pitchH + 0.12 * S;
        const cupBase = markNamedPart(makeMesh('barn_cupola_base', makeRoundedBox(0.92 * S, 0.72 * S, 0.92 * S, 0.04 * S, 2, 2.5, 0.95), matTrim));
        cupBase.position.set(bx, cupY + 0.30 * S, 0);
        animGroup.add(cupBase);

        const louverGeo = makeRecessedPanel(0.56 * S, 0.40 * S, 0.12 * S, 0.06 * S, 0.06 * S, 0.012 * S);
        for (const [li, lx, lz, ry] of [[1, 0, 0.44 * S, 0], [2, 0, -0.44 * S, Math.PI], [3, 0.44 * S, 0, Math.PI * 0.5], [4, -0.44 * S, 0, -Math.PI * 0.5]]) {
            const lv = makeMesh(`barn_cupola_louver_${li}`, louverGeo, matTimber);
            lv.position.set(bx + lx, cupY + 0.34 * S, lz);
            lv.rotation.y = ry;
            animGroup.add(lv);
        }
        louverGeo.dispose();

        const cupRoof = makeMesh('barn_cupola_roof', makeLatheProfile([
            [0, 0], [0.68 * S, 0], [0.68 * S, 0.06 * S], [0.36 * S, 0.34 * S], [0.10 * S, 0.52 * S], [0, 0.56 * S]
        ], 4), matRoof);
        cupRoof.position.set(bx, cupY + 0.64 * S, 0);
        cupRoof.rotation.y = Math.PI * 0.25;
        animGroup.add(cupRoof);

        const vaneMast = makeMesh('barn_weathervane_mast', makeLatheProfile([[0, 0], [0.03 * S, 0], [0.022 * S, 0.52 * S], [0, 0.54 * S]], 8), matIron);
        vaneMast.position.set(bx, cupY + 1.16 * S, 0);
        const vaneArrow = makeMesh('barn_weathervane_arrow', makeBeveledExtrude([
            [-0.36 * S, 0], [-0.18 * S, 0.09 * S], [-0.20 * S, 0.025 * S], [0.22 * S, 0.025 * S],
            [0.34 * S, 0.10 * S], [0.28 * S, 0], [0.34 * S, -0.10 * S], [0.22 * S, -0.025 * S],
            [-0.20 * S, -0.025 * S], [-0.18 * S, -0.09 * S]
        ], 0.024 * S, 0.006 * S), matIron);
        vaneArrow.position.set(bx, cupY + 1.56 * S, 0);
        vaneArrow.rotation.y = 0.45;
        animGroup.add(vaneMast, vaneArrow);
    } else {
        const ventGeo = makeLatheProfile([[0, 0], [0.24 * S, 0], [0.24 * S, 0.24 * S], [0.34 * S, 0.28 * S], [0.18 * S, 0.46 * S], [0, 0.50 * S]], 10);
        for (const sx of [-1, 1]) {
            const vt = makeMesh(`barn_ridge_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matMetal);
            vt.position.set(bx + sx * (L.wallW * 0.24), roofBaseY + L.pitchH + 0.10 * S, 0);
            animGroup.add(vt);
        }
        ventGeo.dispose();
    }

    const taperSlopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const taperSlopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const doorH = 1.92 * S;
    const doorW = 1.84 * S;
    const doorZ = L.wallD * 0.5 + 0.04 * S;
    const doorFrame = markNamedPart(makeMesh('barn_front_door_frame', makeRecessedPanel(doorW, doorH, 0.24 * S, 0.11 * S, 0.16 * S, 0.02 * S), matTrim));
    doorFrame.position.set(bx, wallBaseY + doorH * 0.5, doorZ);
    animGroup.add(doorFrame);

    const leafW = 0.78 * S;
    const leafH = 1.70 * S;
    const leafGeo = makeRoundedBox(leafW, leafH, 0.08 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lx = bx + sgn * (leafW * 0.51);
        const ly = wallBaseY + doorH * 0.5;
        const leaf = makeMesh(`barn_door_leaf_${sgn > 0 ? 'l' : 'r'}`, leafGeo, matSiding);
        leaf.position.set(lx, ly, doorZ + 0.04 * S);
        animGroup.add(leaf);
        makeStrutBetween(`barn_door_x1_${sgn > 0 ? 'l' : 'r'}`, [lx - leafW * 0.42, ly - leafH * 0.44, doorZ + 0.095 * S], [lx + leafW * 0.42, ly + leafH * 0.44, doorZ + 0.095 * S], 0.036 * S, matTrim, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween(`barn_door_x2_${sgn > 0 ? 'l' : 'r'}`, [lx + leafW * 0.42, ly - leafH * 0.44, doorZ + 0.095 * S], [lx - leafW * 0.42, ly + leafH * 0.44, doorZ + 0.095 * S], 0.036 * S, matTrim, { parent: animGroup, embed: 0.01 * S });
    }
    leafGeo.dispose();

    const trackRail = makeMesh('barn_door_track_rail', makeRoundedBox(doorW + 0.68 * S, 0.08 * S, 0.09 * S, 0.015 * S, 1, 2.5), matIron);
    trackRail.position.set(bx, wallBaseY + doorH + 0.08 * S, doorZ + 0.11 * S);
    animGroup.add(trackRail);

    const rollerGeo = makeLatheProfile([[0, -0.025 * S], [0.065 * S, -0.025 * S], [0.065 * S, 0.025 * S], [0, 0.025 * S]], 10);
    for (const rx of [-0.66 * S, -0.18 * S, 0.18 * S, 0.66 * S]) {
        const r = makeMesh(`barn_door_roller_${rx > 0 ? 'l' : 'r'}_${Math.abs(Math.round(rx * 100))}`, rollerGeo, matIron);
        r.position.set(bx + rx, wallBaseY + doorH + 0.08 * S, doorZ + 0.15 * S);
        r.rotation.x = Math.PI * 0.5;
        animGroup.add(r);
    }
    rollerGeo.dispose();

    const quiltPlaque = markNamedPart(makeMesh('barn_quilt_plaque', makeRoundedBox(0.76 * S, 0.76 * S, 0.08 * S, 0.02 * S, 2, 2.5), matTimber));
    quiltPlaque.position.set(bx, wallBaseY + doorH + 0.56 * S, L.wallD * 0.5 * L.wallTaper + 0.06 * S);
    animGroup.add(quiltPlaque);

    const quiltMat = makeCanvasDecal('mat_barn_quilt_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.timber;
        ctx2d.lineWidth = w * 0.05;
        ctx2d.strokeRect(w * 0.04, h * 0.04, w * 0.92, h * 0.92);
        const cx = w * 0.5, cy = h * 0.5, rOut = w * 0.38, rIn = w * 0.15;
        ctx2d.beginPath();
        for (let i = 0; i < 16; i++) {
            const ang = (i * Math.PI) / 8 - Math.PI * 0.5;
            const rr = i % 2 === 0 ? rOut : rIn;
            const px = cx + Math.cos(ang) * rr;
            const py = cy + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fillStyle = pal.siding;
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx2d.fillStyle = '#E0B44C';
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.06 });
    mountSurfaceDecal('barn_quilt_face', quiltPlaque, quiltMat, [0.64 * S, 0.64 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const dormerY = roofBaseY + L.pitchH * 0.46;
    const dormerZ = L.wallD * 0.32;
    const dormerBox = markNamedPart(makeMesh('barn_hayloft_dormer', makeRoundedBox(1.36 * S, 1.18 * S, 1.24 * S, 0.04 * S, 2, 2.5), matSiding));
    dormerBox.position.set(bx, dormerY, dormerZ);
    animGroup.add(dormerBox);

    const dormerRoofPts = [[-0.86 * S, 0], [0, 0.56 * S], [0.86 * S, 0], [0.78 * S, -0.10 * S], [0, 0.42 * S], [-0.78 * S, -0.10 * S]];
    const dormerRoof = makeMesh('barn_dormer_roof', makeBeveledExtrude(dormerRoofPts, 1.56 * S, 0.025 * S, { cornerRadius: 0.02 * S }), matRoof);
    dormerRoof.position.set(bx, dormerY + 0.52 * S, dormerZ + 0.08 * S);
    animGroup.add(dormerRoof);

    const loftDoor = makeMesh('barn_hayloft_door', makeRecessedPanel(0.86 * S, 0.88 * S, 0.16 * S, 0.08 * S, 0.10 * S, 0.015 * S), matTrim);
    loftDoor.position.set(bx, dormerY - 0.04 * S, dormerZ + 0.62 * S);
    const loftGlow = makeMesh('barn_hayloft_glow', makeRoundedBox(0.66 * S, 0.68 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    loftGlow.position.set(bx, dormerY - 0.04 * S, dormerZ + 0.65 * S);
    animGroup.add(loftDoor, loftGlow);

    const lanternX = bx + doorW * 0.5 + 0.34 * S;
    const lanternY = wallBaseY + 1.88 * S;
    const lanternZ = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * (1.88 * S / L.wallH));
    makeStrutBetween('barn_lantern_arm', [lanternX, lanternY + 0.18 * S, lanternZ - 0.04 * S], [lanternX, lanternY + 0.18 * S, lanternZ + 0.30 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const lanternCap = makeMesh('barn_lantern_cap', makeLatheProfile([[0, 0], [0.14 * S, 0], [0.06 * S, 0.10 * S], [0, 0.12 * S]], 8), matIron);
    lanternCap.position.set(lanternX, lanternY + 0.06 * S, lanternZ + 0.26 * S);
    const lanternBulb = makeMesh('barn_lantern_bulb', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 1, 2.4), matGlow, false);
    lanternBulb.position.set(lanternX, lanternY - 0.03 * S, lanternZ + 0.26 * S);
    animGroup.add(lanternCap, lanternBulb);

    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.48 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const winSpecs = [
        [1, bx + L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.85 * S, Math.PI * 0.5, -taperSlopeX],
        [2, bx + L.wallW * 0.5 * taperAtWin + 0.02 * S, -0.85 * S, Math.PI * 0.5, -taperSlopeX],
        [3, bx - L.wallW * 0.5 * taperAtWin - 0.02 * S, 0.85 * S, -Math.PI * 0.5, -taperSlopeX],
        [4, bx - 0.95 * S, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -taperSlopeZ],
        [5, bx + 0.95 * S, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -taperSlopeZ]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`barn_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`barn_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`barn_win_sill_${wi}`, winSillGeo, matTimber);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.40 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); winSillGeo.dispose();

    const rearAwning = makeMesh('barn_rear_leanto_roof', makeRoundedBox(1.85 * S, 0.11 * S, 0.68 * S, 0.025 * S, 2, 2.4), matRoof);
    rearAwning.position.set(bx, wallBaseY + 1.18 * S, -(L.wallD * 0.5 + 0.28 * S));
    rearAwning.rotation.x = -0.26;
    animGroup.add(rearAwning);
    for (const sx of [-0.78 * S, 0.78 * S]) {
        makeStrutBetween(`barn_rear_post_${sx > 0 ? 'l' : 'r'}`, [bx + sx, wallBaseY, -(L.wallD * 0.5 + 0.52 * S)], [bx + sx, wallBaseY + 1.08 * S, -(L.wallD * 0.5 + 0.52 * S)], 0.045 * S, matTimber, { parent: animGroup, embed: 0.02 * S });
    }
    const logGeo = makeLatheProfile([[0, -0.34 * S], [0.09 * S, -0.34 * S], [0.09 * S, 0.34 * S], [0, 0.34 * S]], 8);
    for (let li = 0; li < 4; li++) {
        const log = makeMesh(`barn_firewood_log_${li + 1}`, logGeo, matTimber);
        log.position.set(bx - 0.38 * S + li * 0.25 * S, wallBaseY + 0.11 * S, -(L.wallD * 0.5 + 0.32 * S));
        log.rotation.x = Math.PI * 0.5;
        log.rotation.z = (rand() - 0.5) * 0.08;
        animGroup.add(log);
    }
    logGeo.dispose();

    const baleGeo = makeRoundedBox(0.74 * S, 0.44 * S, 0.48 * S, 0.08 * S, 2, 2.4);
    const rightYardX = Math.min(bx + L.wallW * 0.5 + 0.42 * S, L.plinthW * 0.5 - 0.48 * S);
    const bale1 = markNamedPart(makeMesh('barn_hay_bale_1', baleGeo, matHay));
    bale1.position.set(rightYardX, wallBaseY + 0.22 * S, 0.82 * S);
    bale1.rotation.y = 0.16;
    const bale2 = makeMesh('barn_hay_bale_2', baleGeo, matHay);
    bale2.position.set(rightYardX - 0.04 * S, wallBaseY + 0.22 * S, 0.22 * S);
    bale2.rotation.y = -0.10;
    const bale3 = makeMesh('barn_hay_bale_3', baleGeo, matHay);
    bale3.position.set(rightYardX - 0.02 * S, wallBaseY + 0.64 * S, 0.52 * S);
    bale3.rotation.y = 0.08;
    animGroup.add(bale1, bale2, bale3);
    baleGeo.dispose();

    const trough = markNamedPart(makeMesh('barn_water_trough', makeRecessedPanel(0.54 * S, 0.36 * S, 1.05 * S, 0.06 * S, 0.18 * S, 0.02 * S, { upAxis: '+y' }), matTimber));
    trough.position.set(rightYardX, wallBaseY + 0.18 * S, -0.78 * S);
    animGroup.add(trough);

    const stepStoneGeo = makeRoundedBox(0.74 * S, 0.07 * S, 0.36 * S, 0.025 * S, 1, 2.5);
    for (const [si, sz] of [[1, L.wallD * 0.5 + 0.28 * S], [2, Math.min(L.wallD * 0.5 + 0.66 * S, L.plinthD * 0.5 - 0.26 * S)]]) {
        const st = makeMesh(`barn_entry_step_${si}`, stepStoneGeo, matStone);
        st.position.set(bx, wallBaseY + 0.03 * S, sz);
        animGroup.add(st);
    }
    stepStoneGeo.dispose();

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.84, scaleZ: 1.1 });
    for (const [bi, px, pz] of [
        [1, Math.min(bx + L.wallW * 0.46, L.plinthW * 0.5 - 0.42 * S), Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.42 * S)],
        [2, Math.max(bx - L.wallW * 0.46, -L.plinthW * 0.5 + 0.42 * S), Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.42 * S)]
    ]) {
        const bush = makeMesh(`barn_yard_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(px, wallBaseY + 0.18 * S, pz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    let siloBody = null;
    if (hasSiloAndLoftHoist) {
        const siloX = Math.max(bx - L.wallW * 0.5 - L.rSilo - 0.18 * S, -L.plinthW * 0.5 + L.rSilo + 0.20 * S);
        const siloZ = -L.wallD * 0.16;

        const siloPlinth = makeMesh('barn_silo_base', makeLatheProfile([
            [0, 0], [L.rSilo + 0.08 * S, 0], [L.rSilo + 0.08 * S, 0.48 * S], [L.rSilo + 0.02 * S, 0.54 * S], [0, 0.54 * S]
        ], 16), matStone);
        siloPlinth.position.set(siloX, wallBaseY, siloZ);
        animGroup.add(siloPlinth);

        siloBody = markNamedPart(makeMesh('barn_grain_silo', makeLatheProfile([
            [0, 0], [L.rSilo, 0], [L.rSilo * 0.96, L.siloH], [0, L.siloH]
        ], 18), matSilo));
        siloBody.position.set(siloX, wallBaseY + 0.46 * S, siloZ);
        animGroup.add(siloBody);

        const hoopGeo = makeLatheProfile([
            [0, -0.04 * S], [L.rSilo + 0.045 * S, -0.04 * S], [L.rSilo + 0.045 * S, 0.04 * S], [0, 0.04 * S]
        ], 18);
        for (const hf of [0.22, 0.50, 0.78]) {
            const hoop = makeMesh(`barn_silo_hoop_${Math.round(hf * 100)}`, hoopGeo, matIron);
            hoop.position.set(siloX, wallBaseY + 0.46 * S + L.siloH * hf, siloZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const domePts = [[0, 0], [L.rSilo * 1.06, 0], [L.rSilo * 1.06, 0.08 * S]];
        for (let di = 1; di <= 7; di++) {
            const a = (di / 7) * Math.PI * 0.5;
            domePts.push([Math.cos(a) * L.rSilo * 0.98, 0.08 * S + Math.sin(a) * L.rSilo * 0.92]);
        }
        domePts.push([0, 0.08 * S + L.rSilo * 0.94]);
        const siloDome = markNamedPart(makeMesh('barn_silo_dome', makeLatheProfile(domePts, 18), matMetal));
        siloDome.position.set(siloX, wallBaseY + 0.44 * S + L.siloH, siloZ);
        animGroup.add(siloDome);

        const siloFinial = makeMesh('barn_silo_finial', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.16 * S, 0.14 * S], [0.06 * S, 0.30 * S], [0, 0.34 * S]], 10), matMetal);
        siloFinial.position.set(siloX, wallBaseY + 0.44 * S + L.siloH + L.rSilo * 0.96, siloZ);
        animGroup.add(siloFinial);

        makeStrutBetween('barn_silo_chute', [siloX + L.rSilo * 0.82, wallBaseY + 2.55 * S, siloZ], [bx - L.wallW * 0.46, wallBaseY + 2.15 * S, siloZ], 0.16 * S, matMetal, { parent: animGroup, embed: 0.08 * S });

        const hoistBeam = markNamedPart(makeMesh('barn_hoist_beam', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 1.15 * S, 0.025 * S, 1, 2.5)), matTimber));
        hoistBeam.position.set(bx, dormerY + 0.62 * S, dormerZ + 0.78 * S);
        animGroup.add(hoistBeam);

        const pulleyWheel = makeMesh('barn_hoist_pulley', makeLatheProfile([[0, -0.04 * S], [0.14 * S, -0.04 * S], [0.14 * S, 0.04 * S], [0, 0.04 * S]], 12), matIron);
        pulleyWheel.position.set(bx, dormerY + 0.48 * S, dormerZ + 1.24 * S);
        pulleyWheel.rotation.z = Math.PI * 0.5;
        animGroup.add(pulleyWheel);
        makeStrutBetween('barn_hoist_rope', [bx, dormerY + 0.48 * S, dormerZ + 1.24 * S], [bx, dormerY - 0.10 * S, dormerZ + 1.24 * S], 0.018 * S, matHay, { parent: animGroup, embed: 0.02 * S });
    }

    addSocket('front_entry', animGroup, [bx, wallBaseY, L.wallD * 0.5 + 0.32 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [bx, roofBaseY + L.pitchH + (roofStyle === 'gambrel' ? 1.72 : 0.24) * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [bx + doorW * 0.5 + 0.34 * S, wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([plinth, wallMesh, stoneDado], { name: 'col_barn_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_barn_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (siloBody) {
        addAutoCollider(siloBody, { name: 'col_barn_silo', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}