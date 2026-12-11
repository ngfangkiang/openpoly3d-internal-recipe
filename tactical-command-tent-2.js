// Asset: tactical_command_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (static_diorama) | Vinyl-Chibi Tactical Field HQ

export const meta = {
    id: 'tactical_command_tent',
    name: 'Tactical Command Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'tactical_hq'],
    sceneTags: ['building', 'tent', 'tactical', 'command', 'military', 'rts_base', 'camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasCommsAndSandbags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Olive Drab HQ', values: { colorway: 'olive_drab', accentColor: '', footprintWidth: 4.6, hasCommsAndSandbags: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forward Outpost', values: { colorway: 'olive_drab', accentColor: '', footprintWidth: 4.0, hasCommsAndSandbags: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Desert Battalion HQ', values: { colorway: 'desert_sand', accentColor: '', footprintWidth: 5.2, hasCommsAndSandbags: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Arctic Night Ops', values: { colorway: 'arctic_ops', accentColor: '#00E5FF', footprintWidth: 4.6, hasCommsAndSandbags: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Field Medical Pavilion', values: { colorway: 'desert_sand', accentColor: '#FF9E2C', footprintWidth: 4.9, hasCommsAndSandbags: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_radar_turret', 'armored_supply_crate', 'tactical_watchtower', 'mobile_comms_truck'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasCommsAndSandbags = options.hasCommsAndSandbags !== undefined ? Boolean(options.hasCommsAndSandbags) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCommsAndSandbags, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#4F6343', roof: '#3B4C33', frame: '#383F47', trim: '#7B684C',
            plinth: '#696254', sandbag: '#B8A078', wood: '#8B623B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        desert_sand: {
            canvas: '#C5AA7E', roof: '#9C825B', frame: '#4A433B', trim: '#6B543C',
            plinth: '#8A7557', sandbag: '#D7C39D', wood: '#7D5432', brass: '#D9A441', glow: '#FF9E2C'
        },
        arctic_ops: {
            canvas: '#DCE5EC', roof: '#99ADC0', frame: '#33404E', trim: '#5B6C7D',
            plinth: '#8B98A4', sandbag: '#C4CFD8', wood: '#6E5A49', brass: '#C8A858', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.4) * S,
        plinthH: 0.24 * S,
        plinthD: 5.0 * S,
        wallW: footprintWidth * S,
        wallH: 2.15 * S,
        wallD: 3.35 * S,
        wallTaper: 0.90,
        roofW: (footprintWidth + 0.72) * S,
        roofD: 4.15 * S,
        pitchH: 1.55 * S,
        roofThick: 0.14 * S,
        roofSag: 0.11 * S,
        entryW: 1.38 * S,
        entryH: 1.66 * S,
        entryD: 0.28 * S,
        rPole: 0.042 * S,
        rStake: 0.036 * S,
        rMast: 0.055 * S,
        rDish: 0.42 * S,
        hasCommsAndSandbags: hasCommsAndSandbags ? 1 : 0
    });

    const matPlinth = makeMat('mat_tent_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_tent_roof', 'primary_surface', { color: pal.roof, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', { color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'leather' });
    const matSandbag = makeMat('mat_tent_sandbag', 'secondary_trim', { color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matFrame = makeMat('mat_tent_frame', 'metal_hardware', { color: pal.frame, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_plinth) matByName.mat_tent_plinth.color.set(p.plinth);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_frame) matByName.mat_tent_frame.color.set(p.frame);
        if (matByName.mat_tent_brass) matByName.mat_tent_brass.color.set(p.brass);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.22);
            setNightEmissive(matByName.mat_tent_glow, g, 1.45);
        }
    });

    // 1. Diorama Plinth & Front Duckboard Pad
    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const duckboard = markNamedPart(makeMesh('tent_duckboard_pad', makeRoundedBox(1.56 * S, 0.07 * S, 0.72 * S, 0.018 * S, 1, 2.5), matWood));
    duckboard.position.set(0, L.plinthH + 0.02 * S, L.wallD * 0.5 + 0.40 * S);
    animGroup.add(duckboard);

    const slatGeo = makeRoundedBox(1.42 * S, 0.028 * S, 0.10 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`duckboard_slat_${i + 1}`, slatGeo, matTrim);
        slat.position.set(0, L.plinthH + 0.058 * S, L.wallD * 0.5 + 0.16 * S + i * 0.16 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 2. Primary Tapered Canvas Walls & Reinforced Mud Skirt
    const tentBody = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.4, L.wallTaper), matCanvas));
    tentBody.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(tentBody);

    const mudSkirt = makeMesh('tent_mud_skirt', makeRoundedBox(L.wallW + 0.08 * S, 0.36 * S, L.wallD + 0.08 * S, 0.04 * S, 2, 2.5), matTrim);
    mudSkirt.position.set(0, wallBaseY + 0.18 * S, 0);
    animGroup.add(mudSkirt);

    // 3. Flared Tent Rainfly Roof (ridgeAxis: 'x') + Matched Canvas Gables
    const roofBaseY = wallBaseY + L.wallH - 0.06 * S;
    const roofMesh = markNamedPart(makeMesh('tent_rainfly_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeSpine = markNamedPart(makeMesh('tent_ridge_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.18 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matFrame));
    ridgeSpine.position.set(0, roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeSpine);

    const gHalfD = L.wallD * 0.455;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        gable.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    // 4. External Aluminum Exo-Frame Ribs & Clamped Guy-Line Stakes
    const ribCount = 3;
    const topHalfD = L.wallD * 0.5 * L.wallTaper;
    for (let r = 0; r < ribCount; r++) {
        const rx = (-0.42 + (r / (ribCount - 1)) * 0.84) * L.wallW;
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `exo_rib_leg_${r + 1}_${sz > 0 ? 'f' : 'b'}`,
                [rx, wallBaseY + 0.02 * S, sz * (L.wallD * 0.5 + 0.04 * S)],
                [rx, roofBaseY + 0.06 * S, sz * (topHalfD + 0.06 * S)],
                L.rPole, matFrame, { parent: animGroup, embed: 0.03 * S }
            );
        }
        const ribCap = makeMesh(`exo_rib_clamp_${r + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.30 * S, 0.03 * S, 1, 2.5)), matBrass);
        ribCap.position.set(rx, roofBaseY + L.pitchH + 0.08 * S, 0);
        animGroup.add(ribCap);
    }

    const stakeGeo = makeLatheProfile([[0, 0], [L.rStake, 0.04 * S], [L.rStake, 0.24 * S], [L.rStake * 1.45, 0.26 * S], [L.rStake * 1.45, 0.30 * S], [0, 0.30 * S]], 8);
    const stakeX = Math.min(L.wallW * 0.48 + 0.32 * S, L.plinthW * 0.5 - 0.18 * S);
    const stakeZ = Math.min(L.wallD * 0.5 + 0.52 * S, L.plinthD * 0.5 - 0.18 * S);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matBrass);
            stake.position.set(sx * stakeX, L.plinthH - 0.03 * S, sz * stakeZ);
            stake.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(stake);
            makeStrutBetween(
                `guy_line_${tag}`,
                [sx * (L.roofW * 0.48), roofBaseY + 0.04 * S, sz * (L.roofD * 0.46)],
                [sx * stakeX, L.plinthH + 0.20 * S, sz * stakeZ],
                0.015 * S, matTrim, { parent: animGroup, embed: 0.02 * S }
            );
        }
    }
    stakeGeo.dispose();

    // 5. Recessed Front Command Entrance Vestibule (+Z), Rolled Flap & Awning
    const entryFrame = markNamedPart(makeMesh('tent_entry_vestibule', makeRecessedPanel(L.entryW, L.entryH, L.entryD, 0.11 * S, 0.19 * S, 0.02 * S), matFrame));
    entryFrame.position.set(0, wallBaseY + L.entryH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(entryFrame);

    const entryGlow = makeMesh('tent_entry_holo_glow', makeRoundedBox(L.entryW - 0.32 * S, L.entryH - 0.34 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
    entryGlow.position.set(0, wallBaseY + L.entryH * 0.5, L.wallD * 0.5 + 0.01 * S);
    animGroup.add(entryGlow);

    const rollGeo = makeLatheProfile([[0, -0.58 * S], [0.11 * S, -0.56 * S], [0.12 * S, 0], [0.11 * S, 0.56 * S], [0, 0.58 * S]], 10);
    const doorRoll = markNamedPart(makeMesh('tent_rolled_door_flap', rollGeo, matCanvas));
    doorRoll.rotation.z = Math.PI * 0.5;
    doorRoll.position.set(0, wallBaseY + L.entryH - 0.14 * S, L.wallD * 0.5 + 0.18 * S);
    animGroup.add(doorRoll);
    rollGeo.dispose();

    const strapGeo = makeRoundedBox(0.06 * S, 0.26 * S, 0.26 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const strap = makeMesh(`door_roll_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
        strap.position.set(sgn * 0.36 * S, wallBaseY + L.entryH - 0.14 * S, L.wallD * 0.5 + 0.18 * S);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const entryAwning = markNamedPart(makeMesh('tent_entry_awning', makeRoundedBox(1.88 * S, 0.12 * S, 0.86 * S, 0.03 * S, 2, 2.4), matRoof));
    entryAwning.position.set(0, wallBaseY + L.entryH + 0.18 * S, L.wallD * 0.5 + 0.42 * S);
    entryAwning.rotation.x = 0.22;
    animGroup.add(entryAwning);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `awning_pole_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.80 * S, L.plinthH - 0.02 * S, L.wallD * 0.5 + 0.74 * S],
            [sgn * 0.80 * S, wallBaseY + L.entryH + 0.10 * S, L.wallD * 0.5 + 0.74 * S],
            L.rPole * 0.85, matFrame, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const beaconHouse = makeMesh('tent_entry_beacon_housing', makeRoundedBox(0.20 * S, 0.14 * S, 0.16 * S, 0.025 * S, 1, 2.5), matBrass);
    beaconHouse.position.set(0.72 * S, wallBaseY + L.entryH - 0.06 * S, L.wallD * 0.5 + 0.14 * S);
    const beaconLens = makeMesh('tent_entry_beacon_lens', makeRoundedBox(0.12 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
    beaconLens.position.set(0.72 * S, wallBaseY + L.entryH - 0.06 * S, L.wallD * 0.5 + 0.21 * S);
    animGroup.add(beaconHouse, beaconLens);

    // 6. Armored Viewport Windows (4 Sides, Slope-Matched to Wall Taper)
    const winFrameGeo = makeRecessedPanel(0.78 * S, 0.68 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.58 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.84 * S, 0.11 * S, 0.14 * S, 0.03 * S, 1, 2.4);
    const winY = wallBaseY + 1.32 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    for (const [wi, wx, wz, ry, tilt] of [
        [1, 1.32 * S, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -1.32 * S, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [3, L.wallW * 0.5 * taperAtWin + 0.02 * S, -0.15 * S, Math.PI * 0.5, -slopeX],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), -0.15 * S, -Math.PI * 0.5, -slopeX]
    ]) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matFrame);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glass_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.018 * S, winY, wz + Math.cos(ry) * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`tent_win_shutter_${wi}`, shutterGeo, matTrim);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY + 0.36 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlowGeo.dispose(); shutterGeo.dispose();

    // 7. Back-3/4 Detail (-Z): Rear Field HVAC Climate Unit & Insulated Ducts
    const hvacZ = -Math.min(L.wallD * 0.5 + 0.36 * S, L.plinthD * 0.5 - 0.32 * S);
    const hvacBody = markNamedPart(makeMesh('tent_rear_hvac', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.88 * S, 0.56 * S, 0.04 * S, 2, 2.5)), matFrame));
    hvacBody.position.set(-0.45 * S, L.plinthH + 0.42 * S, hvacZ);
    const hvacGrille = makeMesh('tent_rear_hvac_grille', makeRecessedPanel(0.68 * S, 0.56 * S, 0.12 * S, 0.06 * S, 0.07 * S, 0.012 * S), matBrass);
    hvacGrille.position.set(-0.45 * S, L.plinthH + 0.44 * S, hvacZ - 0.25 * S);
    hvacGrille.rotation.y = Math.PI;
    animGroup.add(hvacBody, hvacGrille);

    for (const [di, dx] of [[1, -0.78 * S], [2, -0.12 * S]]) {
        const ductGeo = makeTaperedTube([
            [dx, L.plinthH + 0.80 * S, hvacZ],
            [dx, L.plinthH + 1.04 * S, hvacZ + 0.12 * S],
            [dx, L.plinthH + 1.02 * S, -L.wallD * 0.46]
        ], 0.11 * S, 10, 10);
        animGroup.add(makeMesh(`tent_hvac_duct_${di}`, ductGeo, matTrim));
    }

    const rearBox = makeMesh('tent_rear_power_box', makeRecessedPanel(0.58 * S, 0.72 * S, 0.18 * S, 0.06 * S, 0.08 * S, 0.014 * S), matFrame);
    rearBox.position.set(0.88 * S, wallBaseY + 0.86 * S, -(L.wallD * 0.5 * 0.96 + 0.04 * S));
    rearBox.rotation.y = Math.PI;
    animGroup.add(rearBox);

    // 8. Top-Down Detail (+Y): Roof Solar Collector Rack & Identification Plate
    const roofPlate = markNamedPart(makeMesh('tent_roof_id_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.08 * S, 0.78 * S, 0.02 * S, 2, 2.5)), matFrame));
    roofPlate.position.set(-0.48 * S, roofBaseY + L.pitchH + 0.14 * S, 0);
    animGroup.add(roofPlate);

    const solarPanel = makeMesh('tent_roof_solar_panel', makeRoundedBox(1.08 * S, 0.06 * S, 0.72 * S, 0.02 * S, 1, 2.5), matBrass);
    solarPanel.position.set(0.92 * S, roofBaseY + L.pitchH - 0.14 * S, 0.56 * S);
    solarPanel.rotation.x = 0.42;
    animGroup.add(solarPanel);

    // 9. 512px Canvas Decals (HQ Fascia Banner & Roof Sector Insignia)
    const hqSignMat = makeCanvasDecal('mat_tent_hq_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B3137';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        ctx2d.moveTo(52, h * 0.68);
        ctx2d.lineTo(92, h * 0.28);
        ctx2d.lineTo(132, h * 0.68);
        ctx2d.lineTo(112, h * 0.68);
        ctx2d.lineTo(92, h * 0.46);
        ctx2d.lineTo(72, h * 0.68);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F5EFE0';
        ctx2d.font = 'bold 92px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01', 158, h * 0.44, 320);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('TACTICAL CMD', 162, h * 0.76, 315);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.16 });

    const signBoard = markNamedPart(makeMesh('tent_hq_fascia_board', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.42 * S, 0.08 * S, 0.015 * S, 1, 2.5)), matFrame));
    signBoard.position.set(0, wallBaseY + L.entryH + 0.34 * S, L.wallD * 0.5 + 0.56 * S);
    animGroup.add(signBoard);
    mountSurfaceDecal('tent_hq_fascia_decal', signBoard, hqSignMat, [1.06 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const roofPatchMat = makeCanvasDecal('mat_tent_roof_patch', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2F363D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 18;
        ctx2d.strokeRect(20, 20, w - 40, h - 40);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 136, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.font = 'bold 148px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H', w * 0.5, h * 0.52, 220);
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('tent_roof_id_decal', roofPlate, roofPatchMat, [0.96 * S, 0.64 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: animGroup });

    // 10. Hero Asymmetric Structure Module: Comms Mast + Dish, Sandbags, Generator & Crates
    if (hasCommsAndSandbags) {
        const mastX = Math.min(L.wallW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.30 * S);
        const mastZ = -Math.min(L.wallD * 0.36, L.plinthD * 0.5 - 0.40 * S);
        const mastH = L.wallH + L.pitchH + 1.15 * S;

        const mastBase = markNamedPart(makeMesh('comms_mast_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.42 * S, 0.52 * S, 0.04 * S, 2, 2.5)), matFrame));
        mastBase.position.set(mastX, L.plinthH + 0.19 * S, mastZ);
        animGroup.add(mastBase);

        const mastPoleGeo = makeLatheProfile([
            [0, 0], [L.rMast * 1.4, 0], [L.rMast * 1.2, mastH * 0.45],
            [L.rMast * 0.85, mastH * 0.48], [L.rMast * 0.72, mastH], [0, mastH]
        ], 10);
        const mastPole = markNamedPart(makeMesh('comms_mast_pole', mastPoleGeo, matFrame));
        mastPole.position.set(mastX, L.plinthH + 0.34 * S, mastZ);
        animGroup.add(mastPole);
        mastPoleGeo.dispose();

        const beaconTip = makeMesh('comms_mast_beacon', makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.03 * S, 1, 2.4), matGlow, false);
        beaconTip.position.set(mastX, L.plinthH + 0.36 * S + mastH, mastZ);
        animGroup.add(beaconTip);

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.32, 0.02 * S], [L.rDish * 0.72, 0.08 * S],
            [L.rDish, 0.17 * S], [L.rDish * 0.94, 0.19 * S], [L.rDish * 0.65, 0.11 * S], [0, 0.05 * S]
        ], 14);
        const dish = markNamedPart(makeMesh('comms_radar_dish', dishGeo, matCanvas));
        dish.position.set(mastX + 0.08 * S, L.plinthH + 0.34 * S + mastH * 0.76, mastZ + 0.16 * S);
        dish.rotation.set(1.12, 0.38, -0.25);
        animGroup.add(dish);
        dishGeo.dispose();

        const feedHorn = makeMesh('comms_dish_feedhorn', makeRoundedBox(0.08 * S, 0.24 * S, 0.08 * S, 0.02 * S, 1, 2.5), matBrass);
        feedHorn.position.set(mastX + 0.15 * S, L.plinthH + 0.34 * S + mastH * 0.78, mastZ + 0.28 * S);
        feedHorn.rotation.set(1.12, 0.38, -0.25);
        animGroup.add(feedHorn);

        makeStrutBetween('comms_mast_brace', [mastX, L.plinthH + 1.85 * S, mastZ], [L.wallW * 0.45, L.plinthH + 1.85 * S, mastZ], 0.032 * S, matFrame, { parent: animGroup, embed: 0.03 * S });

        // Right-Front Field Generator & Supply Crates (Clamped inside Plinth)
        const genX = -Math.min(L.wallW * 0.5 + 0.36 * S, L.plinthW * 0.5 - 0.34 * S);
        const genZ = Math.min(L.wallD * 0.28, L.plinthD * 0.5 - 0.45 * S);
        const genBody = markNamedPart(makeMesh('tent_field_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.62 * S, 0.82 * S, 0.04 * S, 2, 2.5)), matFrame));
        genBody.position.set(genX, L.plinthH + 0.29 * S, genZ);
        const genCap = makeMesh('tent_generator_exhaust', makeRoundedBox(0.14 * S, 0.22 * S, 0.14 * S, 0.03 * S, 1, 2.5), matBrass);
        genCap.position.set(genX, L.plinthH + 0.66 * S, genZ - 0.20 * S);
        animGroup.add(genBody, genCap);

        const crateX = -Math.min(L.wallW * 0.5 + 0.32 * S, L.plinthW * 0.5 - 0.34 * S);
        const crateZ = -0.58 * S;
        const crateBot = markNamedPart(makeMesh('tent_supply_crate_1', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.42 * S, 0.64 * S, 0.03 * S, 2, 2.5)), matWood));
        crateBot.position.set(crateX, L.plinthH + 0.19 * S, crateZ);
        const crateTop = makeMesh('tent_supply_crate_2', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.52 * S, 0.03 * S, 2, 2.5)), matWood);
        crateTop.position.set(crateX + 0.02 * S, L.plinthH + 0.56 * S, crateZ - 0.02 * S);
        crateTop.rotation.y = 0.14;
        animGroup.add(crateBot, crateTop);

        // Front Flank Sandbag Barricades (2-Tier Staggered, Strictly Clamped Inside Plinth)
        const bagGeo = makeRoundedBox(0.46 * S, 0.18 * S, 0.26 * S, 0.06 * S, 2, 2.3);
        const bagZ = Math.min(L.wallD * 0.5 + 0.58 * S, L.plinthD * 0.5 - 0.22 * S);
        let bagIdx = 0;
        for (const sx of [-1, 1]) {
            const baseBagX = sx * Math.min(1.22 * S, L.plinthW * 0.5 - 0.52 * S);
            for (let tier = 0; tier < 2; tier++) {
                const count = tier === 0 ? 2 : 1;
                for (let b = 0; b < count; b++) {
                    bagIdx++;
                    const bx = baseBagX + (tier === 0 ? (b === 0 ? -0.22 * S : 0.22 * S) : 0);
                    const by = L.plinthH + 0.08 * S + tier * 0.175 * S;
                    const bag = makeMesh(`tent_sandbag_${bagIdx}`, bagGeo, matSandbag);
                    bag.position.set(clamp(bx, -L.plinthW * 0.5 + 0.28 * S, L.plinthW * 0.5 - 0.28 * S, bx), by, bagZ - tier * 0.01 * S);
                    bag.rotation.y = (rand() - 0.5) * 0.10;
                    animGroup.add(bag);
                }
            }
        }
        bagGeo.dispose();
    }

    // 11. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.wallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.06 * S, wallBaseY + 1.25 * S, 0.55 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addCollider({
        name: 'col_tent_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, wallBaseY + (L.wallH + L.pitchH * 0.65) * 0.5, 0],
        halfExtents: [L.wallW * 0.52, (L.wallH + L.pitchH * 0.65) * 0.5, L.wallD * 0.52],
        layer: 'architecture'
    });
    addAutoCollider(animGroup, { name: 'col_tent_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}