// Asset: tactical_command_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical Field HQ Tent Diorama (vinyl_chibi) · Flared Canvas Fly · Comms Mast & Generator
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
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['tent', 'command', 'tactical', 'military', 'rts', 'base', 'hq', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_sand', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        hasCommsAndGenerator: { type: 'boolean', group: 'structure', default: true },
        hasCommandAwning: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field HQ',
            values: { colorway: 'olive_drab', accentColor: '', footprintWidth: 4.6, hasCommsAndGenerator: true, hasCommandAwning: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Forward Recon Tent',
            values: { colorway: 'olive_drab', accentColor: '', footprintWidth: 4.0, hasCommsAndGenerator: false, hasCommandAwning: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Desert Command Post',
            values: { colorway: 'desert_sand', accentColor: '', footprintWidth: 5.2, hasCommsAndGenerator: true, hasCommandAwning: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_ops', accentColor: '#00E5FF', footprintWidth: 4.6, hasCommsAndGenerator: true, hasCommandAwning: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Briefing Pavilion',
            values: { colorway: 'desert_sand', accentColor: '#FF9E2C', footprintWidth: 4.9, hasCommsAndGenerator: false, hasCommandAwning: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['field_radar_turret', 'sandbag_bunker_wall', 'tactical_supply_crate', 'armored_recon_jeep'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'arctic_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const hasCommsAndGenerator = options.hasCommsAndGenerator !== undefined ? Boolean(options.hasCommsAndGenerator) : true;
    const hasCommandAwning = options.hasCommandAwning !== undefined ? Boolean(options.hasCommandAwning) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, hasCommsAndGenerator, hasCommandAwning, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#4F6344', roof: '#3B4D33', trim: '#353C44',
            sandbag: '#B8A27E', plinth: '#686D61', glow: '#00E5FF', warm: '#FF9E2C'
        },
        desert_sand: {
            canvas: '#C8AC80', roof: '#A6885B', trim: '#4B4237',
            sandbag: '#D8C49F', plinth: '#9A8463', glow: '#FF9E2C', warm: '#FFBE42'
        },
        arctic_ops: {
            canvas: '#DAE4EC', roof: '#9CB0C2', trim: '#34404E',
            sandbag: '#C4D1DC', plinth: '#8897A6', glow: '#00E5FF', warm: '#FFAE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const hudHex = resolveHex(accentColor, pal.glow);
    const warmHex = pal.warm;

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.9) * S,
        plinthH: 0.24 * S,
        plinthD: 5.2 * S,
        deckY: 0.28 * S,
        tentZ: -0.15 * S,
        wallW: footprintWidth * S,
        wallH: 1.96 * S,
        wallD: 3.2 * S,
        wallTaper: 0.90,
        roofW: (footprintWidth + 0.68) * S,
        roofD: 3.96 * S,
        pitchH: 1.38 * S,
        roofThick: 0.15 * S,
        roofSag: 0.11 * S,
        roofBaseY: 0.28 * S + 1.96 * S - 0.08 * S,
        rFlap: 0.11 * S,
        rStake: 0.028 * S,
        rMast: 0.055 * S,
        rDish: 0.34 * S,
        rPole: 0.036 * S
    });

    const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRoof = makeMat('mat_tent_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_tent_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.28, microKind: 'panel_lines'
    });
    const matSandbag = makeMat('mat_tent_sandbag', 'stone_mineral', {
        color: pal.sandbag, roughness: 0.90, metalness: 0.02, microKind: 'cloth'
    });
    const matPlinth = makeMat('mat_tent_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', {
        color: '#9BA6B2', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_tent_iron', 'metal_hardware', {
        color: '#323840', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.85
    });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', {
        color: '#8E643B', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matWarmGlow = makeMat('mat_tent_warm_glow', 'emissive_core', {
        color: warmHex, roughness: 0.16, metalness: 0.05,
        emissive: warmHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: warmHex, dayEmissiveIntensity: 0.20,
        nightEmissive: warmHex, nightEmissiveIntensity: 1.45
    });
    const matHudGlow = makeMat('mat_tent_hud_glow', 'emissive_core', {
        color: hudHex, roughness: 0.14, metalness: 0.08,
        emissive: hudHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: hudHex, dayEmissiveIntensity: 0.32,
        nightEmissive: hudHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_trim) matByName.mat_tent_trim.color.set(p.trim);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_plinth) matByName.mat_tent_plinth.color.set(p.plinth);
        if (matByName.mat_tent_warm_glow) {
            matByName.mat_tent_warm_glow.color.set(p.warm);
            setDayEmissive(matByName.mat_tent_warm_glow, p.warm, 0.20);
            setNightEmissive(matByName.mat_tent_warm_glow, p.warm, 1.45);
        }
        if (matByName.mat_tent_hud_glow) {
            matByName.mat_tent_hud_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_hud_glow, g, 0.32);
            setNightEmissive(matByName.mat_tent_hud_glow, g, 1.65);
        }
    });

    // Ground Plinth & Stepped Tactical Pad
    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthPad = makeMesh('tent_plinth_pad', makeRoundedBox(L.plinthW - 0.30 * S, 0.06 * S, L.plinthD - 0.30 * S, 0.025 * S, 2, 2.45), matTrim);
    plinthPad.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthPad);

    // Main Tapered Canvas Walls & Mud Skirt
    const wallMesh = markNamedPart(makeMesh('tent_canvas_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.4, L.wallTaper), matCanvas));
    wallMesh.position.set(0, L.deckY + L.wallH * 0.5 - 0.02 * S, L.tentZ);
    animGroup.add(wallMesh);

    const mudSkirt = makeMesh('tent_mud_skirt', makeRoundedBox(L.wallW + 0.12 * S, 0.30 * S, L.wallD + 0.12 * S, 0.045 * S, 2, 2.45, 0.96), matRoof);
    mudSkirt.position.set(0, L.deckY + 0.13 * S, L.tentZ);
    animGroup.add(mudSkirt);

    // Exterior Steel Exoskeleton Ribs along Left & Right Flanks
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.wallH + 0.04 * S, 0.13 * S, 0.022 * S, 1, 2.5));
    const ribZs = [-L.wallD * 0.38, 0, L.wallD * 0.38];
    for (const sx of [-1, 1]) {
        for (const [ri, rz] of ribZs.entries()) {
            const rib = makeMesh(`tent_frame_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matDarkIron);
            const midHalfW = L.wallW * 0.5 * (1 - (1 - L.wallTaper) * 0.5);
            rib.position.set(sx * (midHalfW + 0.03 * S), L.deckY + L.wallH * 0.5 - 0.01 * S, L.tentZ + rz);
            rib.rotation.z = sx * slopeX;
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // Tensioned Guy-Ropes & Ground Stakes (clamped inside plinth)
    const stakeGeo = makeLatheProfile([[0, 0], [L.rStake, 0.02 * S], [L.rStake, 0.16 * S], [L.rStake * 1.45, 0.19 * S], [0, 0.21 * S]], 8);
    const stakeMaxX = L.plinthW * 0.5 - 0.24 * S;
    const stakeMaxZ = L.plinthD * 0.5 - 0.24 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const eaveX = sx * (L.roofW * 0.46);
            const eaveZ = L.tentZ + sz * (L.roofD * 0.44);
            const eaveY = L.roofBaseY + 0.04 * S;
            const stX = Math.max(-stakeMaxX, Math.min(stakeMaxX, sx * (L.wallW * 0.5 + 0.52 * S)));
            const stZ = Math.max(-stakeMaxZ, Math.min(stakeMaxZ, L.tentZ + sz * (L.wallD * 0.5 + 0.56 * S)));
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matDarkIron);
            stake.position.set(stX, L.plinthH - 0.01 * S, stZ);
            stake.rotation.z = -sx * 0.18;
            stake.rotation.x = sz * 0.18;
            animGroup.add(stake);
            makeStrutBetween(`tent_guyrope_${tag}`, [eaveX, eaveY, eaveZ], [stX, L.plinthH + 0.14 * S, stZ], 0.014 * S, matSandbag, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }
    }
    stakeGeo.dispose();

    // Thick Flared Canvas Fly Roof & Clerestory Ridge Vent
    const roofMesh = markNamedPart(makeMesh('tent_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, L.roofBaseY, L.tentZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('tent_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.16 * S, 0.20 * S, 0.035 * S, 2, 2.5)), matDarkIron);
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, L.tentZ);
    animGroup.add(ridgeBeam);

    const ventCap = markNamedPart(makeMesh('tent_roof_vent_cap', makeRoundedBox(L.wallW * 0.62, 0.14 * S, 0.58 * S, 0.035 * S, 2, 2.45, 0.92), matCanvas));
    ventCap.position.set(0, L.roofBaseY + L.pitchH + 0.20 * S, L.tentZ);
    animGroup.add(ventCap);

    for (const sx of [-1, 1]) {
        makeStrutBetween(`tent_vent_post_${sx > 0 ? 'l' : 'r'}`, [sx * L.wallW * 0.24, L.roofBaseY + L.pitchH + 0.04 * S, L.tentZ], [sx * L.wallW * 0.24, L.roofBaseY + L.pitchH + 0.16 * S, L.tentZ], 0.028 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }

    // Matching Gable End Panels (using evalFlaredRoofY with 'x' ridgeAxis)
    const gHalfD = L.wallD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.44, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(sgn * (L.wallW * 0.43), L.roofBaseY, L.tentZ);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Front Recessed Vestibule, Rolled Canvas Door Flaps & Duckboard Mat
    const zFrontBot = L.tentZ + L.wallD * 0.5;
    const vestibule = markNamedPart(makeMesh('tent_front_vestibule', makeRecessedPanel(1.36 * S, 1.66 * S, 0.32 * S, 0.12 * S, 0.20 * S, 0.024 * S), matTrim));
    vestibule.position.set(0, L.deckY + 0.83 * S, zFrontBot + 0.14 * S);
    animGroup.add(vestibule);

    const interiorGlow = makeMesh('tent_interior_glow', makeRoundedBox(1.06 * S, 1.38 * S, 0.06 * S, 0.015 * S, 1, 2.5), matWarmGlow, false);
    interiorGlow.position.set(0, L.deckY + 0.83 * S, zFrontBot + 0.12 * S);
    animGroup.add(interiorGlow);

    const flapGeo = makeLatheProfile([[0, 0], [L.rFlap, 0.03 * S], [L.rFlap * 1.06, 0.72 * S], [L.rFlap, 1.44 * S], [0, 1.48 * S]], 12);
    const strapGeo = makeRoundedBox(L.rFlap * 2.25, 0.06 * S, L.rFlap * 2.25, 0.015 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const flap = makeMesh(`tent_door_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matRoof);
        flap.position.set(sx * 0.62 * S, L.deckY + 0.08 * S, zFrontBot + 0.26 * S);
        animGroup.add(flap);
        const strap = makeMesh(`tent_flap_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
        strap.position.set(sx * 0.62 * S, L.deckY + 0.82 * S, zFrontBot + 0.26 * S);
        animGroup.add(strap);
    }
    flapGeo.dispose(); strapGeo.dispose();

    const duckboard = makeMesh('tent_duckboard_mat', makeRoundedBox(1.44 * S, 0.07 * S, 0.62 * S, 0.02 * S, 2, 2.5), matWood);
    duckboard.position.set(0, L.plinthH + 0.055 * S, zFrontBot + 0.56 * S);
    animGroup.add(duckboard);

    // Front HQ Stencil Plaque + 512px Canvas Decal
    const lintelPlaque = markNamedPart(makeMesh('tent_hq_lintel_plaque', makeRoundedBox(1.48 * S, 0.34 * S, 0.12 * S, 0.022 * S, 2, 2.5), matTrim));
    lintelPlaque.position.set(0, L.deckY + 1.78 * S, zFrontBot + 0.14 * S);
    animGroup.add(lintelPlaque);

    const hqDecalMat = makeCanvasDecal('mat_tent_hq_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.trim;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.beginPath();
        ctx2d.moveTo(56, h * 0.68); ctx2d.lineTo(82, h * 0.32); ctx2d.lineTo(108, h * 0.68);
        ctx2d.lineTo(94, h * 0.68); ctx2d.lineTo(82, h * 0.48); ctx2d.lineTo(70, h * 0.68);
        ctx2d.closePath(); ctx2d.fill();
        ctx2d.fillStyle = '#F5F0E4';
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01 CMD', w * 0.56, h * 0.52, w * 0.72);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('tent_hq_decal', lintelPlaque, hqDecalMat, [1.34 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Side & Rear Tactical Windows with Rolled Storm Shutters
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.62 * S, 0.18 * S, 0.07 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.58 * S, 0.44 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.84 * S, 0.14 * S, 0.16 * S, 0.04 * S, 2, 2.4);
    const winY = L.deckY + 1.18 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.deckY) / L.wallH);
    const winConfigs = [
        [1, L.wallW * 0.5 * taperAtWin + 0.04 * S, L.tentZ + 0.42 * S, Math.PI * 0.5, -slopeX],
        [2, -(L.wallW * 0.5 * taperAtWin + 0.04 * S), L.tentZ + 0.42 * S, -Math.PI * 0.5, -slopeX],
        [3, 0.78 * S, L.tentZ - (L.wallD * 0.5 * taperAtWin + 0.04 * S), Math.PI, -slopeZ]
    ];
    for (const [wi, wx, wz, ry, tilt] of winConfigs) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matTrim);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`tent_win_glass_${wi}`, winGlassGeo, matWarmGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const sh = makeMesh(`tent_win_shutter_${wi}`, shutterGeo, matRoof);
        sh.position.set(wx + Math.sin(ry) * 0.05 * S, winY + 0.36 * S, wz + Math.cos(ry) * 0.05 * S);
        sh.rotation.y = ry;
        animGroup.add(wf, wg, sh);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); shutterGeo.dispose();

    // Rear Tactical HVAC & Fuel Canister Rack (back_34 detail)
    const zBackBot = L.tentZ - L.wallD * 0.5;
    const hvacBody = markNamedPart(makeMesh('tent_rear_hvac', makeRoundedBox(0.92 * S, 0.76 * S, 0.42 * S, 0.04 * S, 2, 2.45), matTrim));
    hvacBody.position.set(-0.78 * S, L.deckY + 0.38 * S, zBackBot - 0.20 * S);
    animGroup.add(hvacBody);
    for (const dx of [-0.24 * S, 0.24 * S]) {
        makeStrutBetween(`tent_hvac_duct_${dx > 0 ? 'l' : 'r'}`, [-0.78 * S + dx, L.deckY + 0.72 * S, zBackBot - 0.20 * S], [-0.78 * S + dx, L.deckY + 0.88 * S, zBackBot + 0.06 * S], 0.065 * S, matSteel, { parent: animGroup, embed: 0.03 * S });
    }
    const jerryGeo = makeRoundedBox(0.24 * S, 0.42 * S, 0.32 * S, 0.03 * S, 2, 2.5);
    for (const [ji, jx] of [0.15 * S, 0.44 * S].entries()) {
        const can = makeMesh(`tent_rear_jerrycan_${ji + 1}`, jerryGeo, ji === 0 ? matRoof : matBrass);
        can.position.set(jx, L.deckY + 0.21 * S, zBackBot - 0.18 * S);
        animGroup.add(can);
    }
    jerryGeo.dispose();

    // Optional Structure 1: Front Extended Command Awning & Tactical Map Table
    if (hasCommandAwning) {
        const awnDepth = 1.02 * S;
        const awnW = 2.55 * S;
        const awnZ = zFrontBot + awnDepth * 0.5 + 0.04 * S;
        const awnTopY = L.roofBaseY + 0.08 * S;
        const awning = markNamedPart(makeMesh('tent_front_awning', makeRoundedBox(awnW, 0.10 * S, awnDepth, 0.03 * S, 2, 2.4), matRoof));
        awning.position.set(0, awnTopY - 0.14 * S, awnZ);
        awning.rotation.x = 0.22;
        animGroup.add(awning);

        const poleZ = Math.min(L.plinthD * 0.5 - 0.24 * S, zFrontBot + awnDepth - 0.06 * S);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`tent_awning_pole_${sx > 0 ? 'l' : 'r'}`, [sx * (awnW * 0.44), L.plinthH, poleZ], [sx * (awnW * 0.44), awnTopY - 0.26 * S, poleZ], L.rPole, matSteel, { parent: animGroup, embed: 0.03 * S });
        }

        const lightBar = makeMesh('tent_awning_floodlight', makeRoundedBox(0.86 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.5), matWarmGlow, false);
        lightBar.position.set(0, awnTopY - 0.28 * S, poleZ - 0.08 * S);
        animGroup.add(lightBar);

        const mapX = 0.88 * S, mapZ = zFrontBot + 0.56 * S;
        const mapBase = markNamedPart(makeMesh('tent_briefing_stand', makeRoundedBox(0.68 * S, 0.72 * S, 0.52 * S, 0.03 * S, 2, 2.5), matTrim));
        mapBase.position.set(mapX, L.deckY + 0.36 * S, mapZ);
        animGroup.add(mapBase);

        const mapTop = makeMesh('tent_briefing_tabletop', makeRoundedBox(0.76 * S, 0.08 * S, 0.58 * S, 0.02 * S, 2, 2.5), matWood);
        mapTop.position.set(mapX, L.deckY + 0.74 * S, mapZ);
        animGroup.add(mapTop);

        const topoDecalMat = makeCanvasDecal('mat_tent_topo_map', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#182A2C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#00E5FF';
            ctx2d.lineWidth = 3;
            for (let g = 1; g < 6; g++) {
                ctx2d.beginPath(); ctx2d.moveTo((w / 6) * g, 0); ctx2d.lineTo((w / 6) * g, h); ctx2d.stroke();
                ctx2d.beginPath(); ctx2d.moveTo(0, (h / 6) * g); ctx2d.lineTo(w, (h / 6) * g); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath(); ctx2d.arc(w * 0.48, h * 0.50, w * 0.24, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.fillStyle = '#FF3B6B';
            ctx2d.beginPath(); ctx2d.arc(w * 0.62, h * 0.38, 12, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.fillStyle = '#E0F7FA';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.fillText('SECTOR 04', 20, 40, w - 40);
        }, { width: 256, height: 256, roughness: 0.22, metalness: 0.05, transparent: false, emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.22 });
        mountSurfaceDecal('tent_topo_decal', mapTop, topoDecalMat, [0.64 * S, 0.46 * S], { face: '+y', surfaceOffset: 0.005 * S, parent: animGroup });
    }

    // Optional Structure 2: Hero Asymmetric Comms Mast (+X) & Field Generator + Sandbags (-X)
    if (hasCommsAndGenerator) {
        // Left (+X): Comms Pedestal, Telescoping Mast, Parabolic Dish & Beacon
        const mastX = L.wallW * 0.5 + 0.48 * S;
        const mastZ = L.tentZ - 0.55 * S;
        const commsBase = markNamedPart(makeMesh('tent_comms_pedestal', makeRoundedBox(0.52 * S, 0.56 * S, 0.52 * S, 0.04 * S, 2, 2.45, 0.90), matTrim));
        commsBase.position.set(mastX, L.deckY + 0.28 * S, mastZ);
        animGroup.add(commsBase);

        const mastH = 3.15 * S;
        const mastGeo = makeLatheProfile([[0, 0], [L.rMast * 1.4, 0.02 * S], [L.rMast * 1.15, mastH * 0.45], [L.rMast * 0.75, mastH * 0.96], [0, mastH]], 12);
        const mastMesh = markNamedPart(makeMesh('tent_comms_mast', mastGeo, matSteel));
        mastMesh.position.set(mastX, L.deckY + 0.50 * S, mastZ);
        animGroup.add(mastMesh);

        const dishGeo = makeLatheProfile([
            [0, 0], [L.rDish * 0.28, 0.02 * S], [L.rDish * 0.72, 0.08 * S], [L.rDish, 0.18 * S],
            [L.rDish * 0.96, 0.21 * S], [L.rDish * 0.66, 0.11 * S], [0, 0.05 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('tent_comms_dish', dishGeo, matSteel));
        dishMesh.position.set(mastX + 0.06 * S, L.deckY + 2.88 * S, mastZ + 0.14 * S);
        dishMesh.rotation.set(0.88, 0.35, 0);
        animGroup.add(dishMesh);

        const beacon = makeMesh('tent_comms_beacon', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matHudGlow, false);
        beacon.position.set(mastX, L.deckY + 0.50 * S + mastH + 0.05 * S, mastZ);
        animGroup.add(beacon);

        // Right (-X): Armored Field Generator, Power Conduit & Sandbag Revetment + Supply Crate
        const genX = -(L.wallW * 0.5 + 0.48 * S);
        const genZ = L.tentZ - 0.45 * S;
        const genBody = markNamedPart(makeMesh('tent_field_generator', makeRoundedBox(0.56 * S, 0.72 * S, 0.96 * S, 0.05 * S, 2, 2.45), matTrim));
        genBody.position.set(genX, L.deckY + 0.36 * S, genZ);
        animGroup.add(genBody);

        const genExhaust = makeMesh('tent_gen_muffler', makeRoundedBox(0.16 * S, 0.38 * S, 0.18 * S, 0.03 * S, 1, 2.5), matDarkIron);
        genExhaust.position.set(genX, L.deckY + 0.82 * S, genZ - 0.28 * S);
        animGroup.add(genExhaust);

        const genLed = makeMesh('tent_gen_status_led', makeRoundedBox(0.12 * S, 0.10 * S, 0.06 * S, 0.015 * S, 1, 2.5), matHudGlow, false);
        genLed.position.set(genX, L.deckY + 0.54 * S, genZ + 0.47 * S);
        animGroup.add(genLed);

        const conduitGeo = makeTaperedTube([
            [genX + 0.24 * S, L.deckY + 0.24 * S, genZ + 0.18 * S],
            [genX + 0.38 * S, L.deckY + 0.08 * S, genZ + 0.22 * S],
            [-(L.wallW * 0.5 - 0.04 * S), L.deckY + 0.16 * S, genZ + 0.22 * S]
        ], 0.036 * S, 10, 8);
        animGroup.add(makeMesh('tent_power_conduit', conduitGeo, matDarkIron));

        // Sandbag Stack + Wooden Tactical Supply Crate on -X front corner
        const bagGeo = makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.95, scaleY: 0.56, scaleZ: 1.55 });
        const bagCoords = [
            [genX, L.deckY + 0.10 * S, genZ + 0.92 * S, 0.08],
            [genX, L.deckY + 0.10 * S, genZ + 1.46 * S, -0.06],
            [genX + 0.02 * S, L.deckY + 0.28 * S, genZ + 1.18 * S, 0.03]
        ];
        for (const [bi, [bx, by, bz, bry]] of bagCoords.entries()) {
            const bag = makeMesh(`tent_sandbag_${bi + 1}`, bagGeo, matSandbag);
            bag.position.set(bx, by, bz);
            bag.rotation.y = bry;
            animGroup.add(bag);
        }
        bagGeo.dispose();

        const crate = markNamedPart(makeMesh('tent_supply_crate', makeRoundedBox(0.52 * S, 0.44 * S, 0.58 * S, 0.03 * S, 2, 2.5), matWood));
        crate.position.set(mastX, L.deckY + 0.22 * S, L.tentZ + 0.82 * S);
        crate.rotation.y = -0.14;
        animGroup.add(crate);
    }

    // Standard Sockets & Analytical Physics Collider
    addSocket('front_entry', animGroup, [0, L.deckY, zFrontBot + 0.48 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.28 * S, L.tentZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 * 0.95 + 0.06 * S, L.deckY + 1.25 * S, L.tentZ + 0.95 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });
    addAutoCollider(animGroup, { name: 'col_tactical_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}