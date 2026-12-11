// Asset: military_command_tent | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Tactile vinyl_chibi field HQ tent with flared canvas roof, recessed command bay, comms mast, generator, sandbags & skinned pennant.

export const meta = {
    id: 'military_command_tent',
    name: 'Military Command Tent',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'tactical_hq'],
    sceneTags: ['building', 'military', 'command_tent', 'hq', 'rts_base', 'tactical', 'camp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'arctic_camo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tentLength: { type: 'number', group: 'proportion', default: 4.8, min: 4.0, max: 5.6, step: 0.4 },
        hasCommsAndSandbags: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Olive Field HQ',
            values: { colorway: 'olive_drab', accentColor: '', tentLength: 4.8, hasCommsAndSandbags: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Recon Tent',
            values: { colorway: 'desert_tan', accentColor: '', tentLength: 4.0, hasCommsAndSandbags: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Command Post',
            values: { colorway: 'olive_drab', accentColor: '#FF9E2C', tentLength: 5.6, hasCommsAndSandbags: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Arctic Night Ops',
            values: { colorway: 'arctic_camo', accentColor: '#00E5FF', tentLength: 4.4, hasCommsAndSandbags: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Desert Forward Camp',
            values: { colorway: 'desert_tan', accentColor: '#FF9E2C', tentLength: 5.2, hasCommsAndSandbags: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tactical_ammo_crate', 'field_radar_turret', 'military_jeep_recon', 'sandbag_bunker_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_camo'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tentLength = clamp(options.tentLength, 4.0, 5.6, 4.8);
    const hasCommsAndSandbags = options.hasCommsAndSandbags !== undefined ? Boolean(options.hasCommsAndSandbags) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tentLength, hasCommsAndSandbags, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_drab: {
            canvas: '#5A6B47', roof: '#4A5A39', skirt: '#353E2D',
            soil: '#786D5C', sandbag: '#B9A682', wood: '#7A5432',
            steel: '#5A636C', flag: '#B83939', glow: '#FF9E2C'
        },
        desert_tan: {
            canvas: '#C5AC80', roof: '#B29668', skirt: '#6B5A42',
            soil: '#B89B72', sandbag: '#D2C09C', wood: '#875D38',
            steel: '#686A66', flag: '#C45B2C', glow: '#FFAE38'
        },
        arctic_camo: {
            canvas: '#D6DEE6', roof: '#BAC6D2', skirt: '#4C5866',
            soil: '#9AA8B5', sandbag: '#C4CED8', wood: '#6E5642',
            steel: '#4B5764', flag: '#2F6FD6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        wallTaper: clamp(roleProfile.wallTaper, 0.91, 0.95, 0.93),
        plinthW: (tentLength + 1.8) * S,
        plinthH: 0.22 * S,
        plinthD: 5.0 * S,
        wallW: tentLength * S,
        wallH: 2.15 * S,
        wallD: 3.2 * S,
        roofW: (tentLength + 0.56) * S,
        roofD: 3.85 * S,
        pitchH: 1.48 * S,
        roofThick: 0.14 * S,
        roofSag: 0.09 * S,
        doorX: -0.45 * S,
        doorW: 1.34 * S,
        doorH: 1.76 * S,
        hasCommsAndSandbags: hasCommsAndSandbags ? 1 : 0
    });

    const matSoil = makeMat('mat_tent_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matCanvas = makeMat('mat_tent_canvas', 'cloth_accent', { color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matRoof = makeMat('mat_tent_roof', 'primary_surface', { color: pal.roof, roughness: 0.82, metalness: 0.03, microKind: 'cloth_fold' });
    const matSkirt = makeMat('mat_tent_skirt', 'secondary_trim', { color: pal.skirt, roughness: 0.64, metalness: 0.06, microKind: 'rubber' });
    const matSandbag = makeMat('mat_tent_sandbag', 'cloth_accent', { color: pal.sandbag, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket' });
    const matWood = makeMat('mat_tent_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matSteel = makeMat('mat_tent_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matDarkIron = makeMat('mat_tent_dark_iron', 'metal_hardware', { color: '#343A42', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_tent_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFlag = makeMat('mat_tent_flag', 'cloth_accent', { color: pal.flag, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_tent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tent_soil) matByName.mat_tent_soil.color.set(p.soil);
        if (matByName.mat_tent_canvas) matByName.mat_tent_canvas.color.set(p.canvas);
        if (matByName.mat_tent_roof) matByName.mat_tent_roof.color.set(p.roof);
        if (matByName.mat_tent_skirt) matByName.mat_tent_skirt.color.set(p.skirt);
        if (matByName.mat_tent_sandbag) matByName.mat_tent_sandbag.color.set(p.sandbag);
        if (matByName.mat_tent_wood) matByName.mat_tent_wood.color.set(p.wood);
        if (matByName.mat_tent_steel) matByName.mat_tent_steel.color.set(p.steel);
        if (matByName.mat_tent_flag) matByName.mat_tent_flag.color.set(p.flag);
        if (matByName.mat_tent_glow) {
            matByName.mat_tent_glow.color.set(g);
            setDayEmissive(matByName.mat_tent_glow, g, 0.20);
            setNightEmissive(matByName.mat_tent_glow, g, 1.50);
        }
    });

    // 1. Grounded diorama plinth & duckboard entrance deck
    const plinth = markNamedPart(makeMesh('tent_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallBaseY = L.plinthH - 0.02 * S;
    const entryDeck = markNamedPart(makeMesh('tent_entry_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.44 * S, 0.08 * S, 0.78 * S, 0.02 * S, 2, 2.5)), matWood));
    entryDeck.position.set(L.doorX, L.plinthH + 0.02 * S, L.wallD * 0.5 + 0.40 * S);
    animGroup.add(entryDeck);

    // 2. Primary tapered canvas walls, waterproof mud-skirt & frame ribs
    const wallMesh = markNamedPart(makeMesh('tent_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.4, L.wallTaper), matCanvas));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const mudSkirt = makeMesh('tent_mud_skirt', makeRoundedBox(L.wallW + 0.08 * S, 0.40 * S, L.wallD + 0.08 * S, 0.05 * S, 2, 2.45), matSkirt);
    mudSkirt.position.set(0, wallBaseY + 0.20 * S, 0);
    animGroup.add(mudSkirt);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.wallH + 0.06 * S, 0.12 * S, 0.025 * S, 1, 2.5));
    const ribCount = Math.max(3, Math.round(tentLength / 1.4));
    for (let i = 0; i < ribCount; i++) {
        const rx = -L.wallW * 0.46 + (i / (ribCount - 1)) * L.wallW * 0.92;
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`tent_frame_rib_${i}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matSteel);
            rib.position.set(rx, wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.49));
            rib.rotation.x = sz * Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
            animGroup.add(rib);
        }
    }
    ribGeo.dispose();

    // 3. Flared pitched canvas roof (ridgeAxis: 'x'), watertight gables, ridge pole & roof vents
    const roofBaseY = wallBaseY + L.wallH - 0.05 * S;
    const roofMesh = markNamedPart(makeMesh('tent_canopy_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh('tent_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.12 * S, 0.16 * S, 0.22 * S, 0.04 * S, 2, 2.5)), matSkirt);
    ridgeCap.position.set(0, roofBaseY + L.pitchH + 0.04 * S, 0);
    animGroup.add(ridgeCap);

    const gHalfD = L.wallD * 0.465;
    const gablePts = [[-gHalfD, -0.03 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.03 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`tent_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCanvas);
        g.position.set(sgn * (L.wallW * 0.445), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const ventGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.14 * S, 0.26 * S],
        [0.24 * S, 0.28 * S], [0.24 * S, 0.34 * S], [0.06 * S, 0.42 * S], [0, 0.43 * S]
    ], 12);
    for (const [vi, vx] of [[1, -L.wallW * 0.24], [2, L.wallW * 0.24]]) {
        const vent = makeMesh(`tent_roof_vent_${vi}`, ventGeo, matSteel);
        vent.position.set(vx, roofBaseY + L.pitchH + 0.02 * S, 0);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 4. Corner tent stakes & taut guy ropes (clamped inside plinth)
    const stakeGeo = makeLatheProfile([[0, 0], [0.045 * S, 0.03 * S], [0.05 * S, 0.28 * S], [0.062 * S, 0.30 * S], [0, 0.32 * S]], 8);
    const stakeX = L.wallW * 0.5 + 0.54 * S;
    const stakeZ = L.wallD * 0.5 + 0.52 * S;
    const eaveY = roofBaseY + 0.04 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const stake = makeMesh(`tent_stake_${tag}`, stakeGeo, matWood);
            stake.position.set(sx * stakeX, L.plinthH - 0.03 * S, sz * stakeZ);
            stake.rotation.set(sz * 0.24, 0, -sx * 0.24);
            animGroup.add(stake);
            makeStrutBetween(
                `tent_guy_rope_${tag}`,
                [sx * (L.roofW * 0.47), eaveY, sz * (L.roofD * 0.47)],
                [sx * stakeX, L.plinthH + 0.20 * S, sz * stakeZ],
                0.014 * S, matSandbag, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }
    }
    stakeGeo.dispose();

    // 5. Recessed front command entrance vestibule, rolled canvas flaps, overhead awning & bulkhead lamp
    const doorBay = markNamedPart(makeMesh('tent_front_entry_bay', makeRecessedPanel(L.doorW, L.doorH, 0.28 * S, 0.11 * S, 0.20 * S, 0.024 * S), matSkirt));
    doorBay.position.set(L.doorX, wallBaseY + L.doorH * 0.5 + 0.04 * S, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorBay);

    const entryGlow = makeMesh('tent_entry_glow', makeRoundedBox(L.doorW - 0.28 * S, L.doorH - 0.28 * S, 0.05 * S, 0.015 * S, 1, 2.6), matGlow, false);
    entryGlow.position.set(L.doorX, wallBaseY + L.doorH * 0.5 + 0.04 * S, L.wallD * 0.5 + 0.02 * S);
    animGroup.add(entryGlow);

    const flapRollGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.13 * S, L.doorH * 0.45],
        [0.12 * S, L.doorH * 0.92], [0.09 * S, L.doorH * 0.98], [0, L.doorH]
    ], 10);
    const strapGeo = makeRoundedBox(0.29 * S, 0.06 * S, 0.29 * S, 0.02 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fx = L.doorX + sgn * (L.doorW * 0.5 + 0.06 * S);
        const flap = makeMesh(`tent_rolled_flap_${sgn > 0 ? 'l' : 'r'}`, flapRollGeo, matCanvas);
        flap.position.set(fx, wallBaseY + 0.06 * S, L.wallD * 0.5 + 0.14 * S);
        animGroup.add(flap);
        for (const sy of [0.35, 0.72]) {
            const band = makeMesh(`tent_flap_strap_${sgn > 0 ? 'l' : 'r'}_${sy > 0.5 ? 'top' : 'bot'}`, strapGeo, matSkirt);
            band.position.set(fx, wallBaseY + L.doorH * sy, L.wallD * 0.5 + 0.14 * S);
            animGroup.add(band);
        }
    }
    flapRollGeo.dispose();
    strapGeo.dispose();

    const awningY = wallBaseY + L.doorH + 0.18 * S;
    const awning = markNamedPart(makeMesh('tent_entry_awning', makeRoundedBox(L.doorW + 0.52 * S, 0.10 * S, 0.86 * S, 0.03 * S, 2, 2.4), matRoof));
    awning.position.set(L.doorX, awningY, L.wallD * 0.5 + 0.40 * S);
    awning.rotation.x = 0.22;
    animGroup.add(awning);

    for (const sgn of [-1, 1]) {
        const px = L.doorX + sgn * (L.doorW * 0.5 + 0.16 * S);
        makeStrutBetween(
            `awning_pole_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.plinthH + 0.03 * S, L.wallD * 0.5 + 0.74 * S],
            [px, awningY - 0.08 * S, L.wallD * 0.5 + 0.74 * S],
            0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const lampBase = makeMesh('tent_entry_lamp_housing', makeRoundedBox(0.32 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5), matDarkIron);
    lampBase.position.set(L.doorX, wallBaseY + L.doorH + 0.06 * S, L.wallD * 0.5 + 0.18 * S);
    const lampLens = makeMesh('tent_entry_lamp_lens', makeRoundedBox(0.22 * S, 0.08 * S, 0.10 * S, 0.02 * S, 1, 2.6), matGlow, false);
    lampLens.position.set(L.doorX, wallBaseY + L.doorH + 0.03 * S, L.wallD * 0.5 + 0.22 * S);
    animGroup.add(lampBase, lampLens);

    // 6. HQ stencil signage plaque + circular division emblem decals
    const signPlate = markNamedPart(makeMesh('tent_hq_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.34 * S, 0.07 * S, 0.02 * S, 2, 2.5)), matDarkIron));
    signPlate.position.set(L.doorX, awningY + 0.18 * S, L.wallD * 0.5 + 0.76 * S);
    animGroup.add(signPlate);

    const hqDecalMat = makeCanvasDecal('mat_tent_hq_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3128';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E0B44A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#E0B44A';
        ctx2d.fillRect(24, h - 34, w - 48, 12);
        ctx2d.fillStyle = '#F4EFE0';
        ctx2d.font = 'bold 88px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HQ-01 CMD', w * 0.5, h * 0.44, w - 64);
    }, { width: 512, height: 256, transparent: false, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('tent_hq_sign_decal', signPlate, hqDecalMat, [1.14 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    const emblemPlate = makeMesh('tent_emblem_plate', makeLatheProfile([[0, 0], [0.34 * S, 0], [0.34 * S, 0.04 * S], [0, 0.04 * S]], 16), matSkirt);
    emblemPlate.rotation.x = Math.PI * 0.5;
    emblemPlate.position.set(L.wallW * 0.27, wallBaseY + 1.48 * S, L.wallD * 0.5 * (1 - (1 - L.wallTaper) * (1.48 / 2.15)) + 0.02 * S);
    animGroup.add(emblemPlate);

    const starDecalMat = makeCanvasDecal('mat_tent_star_emblem', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.fillStyle = '#364230';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E8C45A';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F2EAD6';
        ctx2d.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? w * 0.28 : w * 0.12;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('tent_emblem_decal', emblemPlate, starDecalMat, [0.58 * S, 0.58 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup });

    // 7. Tactical screened windows with rolled storm shutters (4-view polish)
    const winFrameGeo = makeRecessedPanel(0.84 * S, 0.68 * S, 0.16 * S, 0.08 * S, 0.10 * S, 0.015 * S);
    const winGlowGeo = makeRoundedBox(0.64 * S, 0.48 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winRollGeo = makeLatheProfile([[0, 0], [0.075 * S, 0.01 * S], [0.08 * S, 0.88 * S], [0, 0.90 * S]], 8);
    const winY = wallBaseY + 1.26 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, L.wallW * 0.26, L.wallD * 0.5 * taperAtWin + 0.02 * S, 0, -slopeZ],
        [2, -L.wallW * 0.20, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.22, -(L.wallD * 0.5 * taperAtWin + 0.02 * S), Math.PI, -slopeZ],
        [4, L.wallW * 0.5 * taperAtWin + 0.02 * S, 0.28 * S, Math.PI * 0.5, -slopeX],
        [5, -(L.wallW * 0.5 * taperAtWin + 0.02 * S), 0.28 * S, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`tent_win_frame_${wi}`, winFrameGeo, matSkirt);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);

        const wg = makeMesh(`tent_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);

        const wr = makeMesh(`tent_win_shutter_${wi}`, winRollGeo, matRoof);
        wr.position.set(wx + Math.sin(ry) * 0.07 * S, winY + 0.36 * S, wz + Math.cos(ry) * 0.07 * S);
        wr.rotation.set(0, ry, Math.PI * 0.5);
        wr.translateY(-0.45 * S);
        animGroup.add(wf, wg, wr);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winRollGeo.dispose();

    // 8. Rear supply crates & tactical cable junction box (back_34 detail, clamped inside plinth)
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.44 * S, 0.46 * S, 0.03 * S, 2, 2.5));
    const rearCrate1 = markNamedPart(makeMesh('tent_rear_crate_1', crateGeo, matWood));
    rearCrate1.position.set(-0.55 * S, L.plinthH + 0.20 * S, -(L.wallD * 0.5 + 0.36 * S));
    rearCrate1.rotation.y = 0.08;
    const rearCrate2 = makeMesh('tent_rear_crate_2', crateGeo, matSkirt);
    rearCrate2.position.set(0.25 * S, L.plinthH + 0.20 * S, -(L.wallD * 0.5 + 0.38 * S));
    rearCrate2.rotation.y = -0.10;
    const rearCrateTop = makeMesh('tent_rear_crate_top', makeRoundedBox(0.48 * S, 0.30 * S, 0.34 * S, 0.025 * S, 2, 2.5), matWood);
    rearCrateTop.position.set(-0.52 * S, L.plinthH + 0.55 * S, -(L.wallD * 0.5 + 0.36 * S));
    rearCrateTop.rotation.y = -0.14;
    animGroup.add(rearCrate1, rearCrate2, rearCrateTop);
    crateGeo.dispose();

    // 9. Hero Asymmetric Tactical Package: Comms Mast + Dish, Field Generator + Cable, Sandbags & Skinned Pennant
    let commsBase = null;
    if (hasCommsAndSandbags) {
        // 9a. Tactical Comms Mast & Parabolic Dish (left-rear +X, -Z)
        const mastX = L.wallW * 0.5 + 0.44 * S;
        const mastZ = -L.wallD * 0.28;
        const mastH = L.wallH + L.pitchH + 1.05 * S;

        commsBase = markNamedPart(makeMesh('comms_mast_base', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.36 * S, 0.54 * S, 0.04 * S, 2, 2.5)), matDarkIron));
        commsBase.position.set(mastX, L.plinthH + 0.16 * S, mastZ);
        animGroup.add(commsBase);

        const mastPole = markNamedPart(makeMesh('comms_mast_pole', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.08 * S, mastH * 0.45],
            [0.06 * S, mastH * 0.46], [0.05 * S, mastH], [0, mastH + 0.02 * S]
        ], 10), matSteel));
        mastPole.position.set(mastX, L.plinthH + 0.30 * S, mastZ);
        animGroup.add(mastPole);

        makeStrutBetween('comms_mast_brace', [L.wallW * 0.46, wallBaseY + L.wallH * 0.78, mastZ], [mastX, wallBaseY + L.wallH * 0.82, mastZ], 0.032 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S });

        const dishY = L.plinthH + mastH - 0.32 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.48 * S, 0.12 * S], [0.54 * S, 0.24 * S],
            [0.50 * S, 0.26 * S], [0.42 * S, 0.15 * S], [0.10 * S, 0.05 * S], [0, 0.05 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('comms_sat_dish', dishGeo, matSteel));
        dishMesh.position.set(mastX + 0.08 * S, dishY, mastZ + 0.14 * S);
        dishMesh.rotation.set(0.95, 0.35, -0.25);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('comms_dish_feedhorn', makeLatheProfile([[0, 0], [0.04 * S, 0], [0.05 * S, 0.12 * S], [0, 0.14 * S]], 8), matBrass);
        feedHorn.position.set(mastX + 0.20 * S, dishY + 0.18 * S, mastZ + 0.36 * S);
        animGroup.add(feedHorn);
        makeStrutBetween('comms_feed_strut', [mastX + 0.08 * S, dishY, mastZ + 0.14 * S], [mastX + 0.20 * S, dishY + 0.20 * S, mastZ + 0.36 * S], 0.018 * S, matDarkIron, { parent: animGroup, embed: 0.02 * S });

        const beaconMesh = makeMesh('comms_mast_beacon', makeLatheProfile([[0, 0], [0.065 * S, 0.02 * S], [0.065 * S, 0.14 * S], [0, 0.18 * S]], 10), matGlow, false);
        beaconMesh.position.set(mastX, L.plinthH + 0.28 * S + mastH, mastZ);
        animGroup.add(beaconMesh);

        // 9b. Portable Field Generator & Power Cable (right-rear -X, -Z)
        const genX = -(L.wallW * 0.5 + 0.46 * S);
        const genZ = -L.wallD * 0.22;
        const genBody = markNamedPart(makeMesh('field_generator', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.66 * S, 0.96 * S, 0.05 * S, 2, 2.45)), matDarkIron));
        genBody.position.set(genX, L.plinthH + 0.31 * S, genZ);
        animGroup.add(genBody);

        const genVent = makeMesh('generator_vent_panel', makeRecessedPanel(0.10 * S, 0.38 * S, 0.58 * S, 0.05 * S, 0.06 * S, 0.014 * S, { upAxis: '-x' }), matSteel);
        genVent.position.set(genX - 0.30 * S, L.plinthH + 0.34 * S, genZ);
        animGroup.add(genVent);

        const genExhaust = makeMesh('generator_exhaust', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.36 * S], [0.07 * S, 0.40 * S], [0, 0.42 * S]], 8), matSteel);
        genExhaust.position.set(genX - 0.14 * S, L.plinthH + 0.62 * S, genZ - 0.28 * S);
        animGroup.add(genExhaust);

        const cableGeo = makeTaperedTube([
            [genX + 0.26 * S, L.plinthH + 0.20 * S, genZ + 0.18 * S],
            [genX + 0.38 * S, L.plinthH + 0.06 * S, genZ + 0.24 * S],
            [-(L.wallW * 0.5 - 0.04 * S), L.plinthH + 0.16 * S, genZ + 0.24 * S]
        ], 0.032 * S, 10, 6);
        animGroup.add(makeMesh('generator_power_cable', cableGeo, matSkirt));

        // 9c. Two-tier Sandbag Perimeter Barricade (front-right +X, +Z, clamped inside plinth)
        const bagGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.45, scaleY: 0.52, scaleZ: 0.85, seed: 17 });
        const bagStartX = L.doorX + L.doorW * 0.5 + 0.58 * S;
        const bagZ = L.wallD * 0.5 + 0.52 * S;
        const bagCount = 4;
        for (let tier = 0; tier < 2; tier++) {
            const count = bagCount - tier;
            for (let bi = 0; bi < count; bi++) {
                const bx = bagStartX + (bi + tier * 0.5) * 0.44 * S;
                if (bx > L.plinthW * 0.5 - 0.36 * S) continue;
                const bag = makeMesh(`sandbag_t${tier}_${bi}`, bagGeo, matSandbag);
                bag.position.set(bx, L.plinthH + 0.10 * S + tier * 0.20 * S, bagZ + (rand() - 0.5) * 0.04 * S);
                bag.rotation.set((rand() - 0.5) * 0.06, (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.06);
                animGroup.add(bag);
            }
        }
        bagGeo.dispose();

        // 9d. Front-Left Command Flagpole & Skinned Flowing Pennant (clamped inside plinth)
        const flagX = -(L.wallW * 0.44);
        const flagZ = L.wallD * 0.5 + 0.54 * S;
        const flagH = L.wallH + L.pitchH + 0.55 * S;
        const flagPole = markNamedPart(makeMesh('command_flag_pole', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.12 * S, 0.14 * S], [0.042 * S, 0.16 * S], [0.032 * S, flagH], [0, flagH + 0.01 * S]
        ], 10), matSteel));
        flagPole.position.set(flagX, L.plinthH - 0.02 * S, flagZ);
        animGroup.add(flagPole);

        const flagFinial = makeMesh('command_flag_finial', makeLatheProfile([[0, 0], [0.065 * S, 0.05 * S], [0.065 * S, 0.10 * S], [0, 0.15 * S]], 10), matBrass);
        flagFinial.position.set(flagX, L.plinthH - 0.02 * S + flagH, flagZ);
        animGroup.add(flagFinial);

        const pennantW = 0.96 * S;
        const pennantH = 0.54 * S;
        const pennantGeo = makeSubdividedSheet(pennantW, pennantH, 0.02 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        pennantGeo.translate(0, -pennantH * 0.5, 0);
        const flagRig = bindAutoSkinByAxis('command_flag_pennant', pennantGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(flagX + 0.02 * S, L.plinthH + flagH - 0.34 * S, flagZ);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, L.plinthH + 0.06 * S, L.wallD * 0.5 + 0.58 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.5 + 0.06 * S, wallBaseY + 1.25 * S, -0.35 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_tent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([wallMesh, roofMesh], { name: 'col_tent_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (commsBase) {
        addAutoCollider(commsBase, { name: 'col_comms_station', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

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