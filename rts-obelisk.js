// Asset: rts_obelisk | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Tactical RTS laser defense obelisk with stepped bunker plinth, charge collars & 360-deg rotary prism crown
// Rig: rotary_mechanism (turret_yaw_pivot -> ring_outer_pivot, core_pivot, barrel_pitch_pivot -> recoil_pivot)

export const meta = {
    id: 'rts_obelisk',
    name: 'RTS Laser Obelisk',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['defense_turret', 'energy_beam_tower', 'rotary_prism', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['rts', 'obelisk', 'laser_tower', 'defense', 'scifi', 'base_building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'steel_cobalt', 'sand_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 6.4, min: 5.2, max: 7.8, step: 0.4 },
        ringCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCapacitorPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Laser Spire', values: { colorway: 'obsidian_crimson', accentColor: '', spireHeight: 6.4, ringCount: 2, hasCapacitorPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Beacon', values: { colorway: 'steel_cobalt', accentColor: '', spireHeight: 5.2, ringCount: 1, hasCapacitorPylons: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Overcharge Spire', values: { colorway: 'obsidian_crimson', accentColor: '', spireHeight: 7.8, ringCount: 3, hasCapacitorPylons: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Charge Lock-On', values: { colorway: 'obsidian_crimson', accentColor: '#FF2A55', spireHeight: 6.8, ringCount: 3, hasCapacitorPylons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Desert Solar Monolith', values: { colorway: 'sand_amber', accentColor: '#FF9E2C', spireHeight: 6.0, ringCount: 2, hasCapacitorPylons: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rts_command_center', 'rts_power_plant', 'rts_radar_array', 'rts_plasma_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, mountOnBounds, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'steel_cobalt', 'sand_amber'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 5.2, 7.8, 6.4);
    const ringCount = clampInt(options.ringCount, 1, 3, 2);
    const hasCapacitorPylons = options.hasCapacitorPylons !== undefined ? Boolean(options.hasCapacitorPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, ringCount, hasCapacitorPylons, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: {
            armor: '#363C46', trim: '#232830', concrete: '#6A717D',
            metal: '#A6B2C0', copper: '#C98A42', lens: '#FFB3C1', core: '#FF2E54'
        },
        steel_cobalt: {
            armor: '#B6C2CF', trim: '#424E5E', concrete: '#757E8A',
            metal: '#D0DBE6', copper: '#D4A24C', lens: '#8FD3F4', core: '#00E5FF'
        },
        sand_amber: {
            armor: '#C8B08A', trim: '#594A38', concrete: '#8B7D6B',
            metal: '#B5B0A4', copper: '#D4943A', lens: '#FFE0A3', core: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const coreHex = resolveHex(accentColor, pal.core);

    const plinthH = 0.44 * S;
    const collarBaseH = 0.34 * S;
    const shaftBotY = plinthH + collarBaseH - 0.04 * S;
    const headTotalH = 1.62 * S;
    const shaftH = Math.max(2.6 * S, spireHeight * S - shaftBotY - headTotalH);
    const shaftTopY = shaftBotY + shaftH;
    const yawPivotY = shaftTopY + 0.04 * S;

    const L = strictLayout({
        S, ringCount, hasCapacitorPylons,
        rPlinthBot: 1.98 * S, rPlinthTop: 1.72 * S, plinthH,
        collarBaseW: 1.92 * S, collarBaseH,
        shaftBotW: 1.38 * S, shaftTaper: 0.54, shaftBotY, shaftH, shaftTopY,
        shaftTopW: 1.38 * S * 0.54,
        yawPivotY,
        rSlew: 0.62 * S, slewH: 0.24 * S,
        prongH: 1.24 * S, prongSpanX: 0.44 * S,
        rRing: 0.56 * S,
        rCore: 0.22 * S, coreH: 0.72 * S, coreLocalY: 0.78 * S,
        rLens: 0.17 * S,
        rPylon: 0.24 * S, pylonH: 1.18 * S, pylonX: 1.28 * S
    });

    const evalShaftHalfW = (worldY) => {
        const u = Math.max(0, Math.min(1, (worldY - L.shaftBotY) / L.shaftH));
        return (L.shaftBotW * 0.5) * (1 - (1 - L.shaftTaper) * u);
    };

    const matArmor = makeMat('mat_obelisk_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14,
        microKind: roleProfile.primaryMicroKind || 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_obelisk_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.18, weathering: 'subtle'
    });
    const matConcrete = makeMat('mat_obelisk_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
    });
    const matMetal = makeMat('mat_obelisk_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCopper = makeMat('mat_obelisk_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matLens = makeMat('mat_obelisk_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matCore = makeMat('mat_obelisk_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.8, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_obelisk_armor) matByName.mat_obelisk_armor.color.set(p.armor);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.trim);
        if (matByName.mat_obelisk_concrete) matByName.mat_obelisk_concrete.color.set(p.concrete);
        if (matByName.mat_obelisk_metal) matByName.mat_obelisk_metal.color.set(p.metal);
        if (matByName.mat_obelisk_copper) matByName.mat_obelisk_copper.color.set(p.copper);
        if (matByName.mat_obelisk_lens) matByName.mat_obelisk_lens.color.set(p.lens);
        if (matByName.mat_obelisk_core) {
            matByName.mat_obelisk_core.color.set(cHex);
            setDayEmissive(matByName.mat_obelisk_core, cHex, 0.48);
            setNightEmissive(matByName.mat_obelisk_core, cHex, 1.85);
        }
    });

    // ---- 1. Reinforced Octagonal Plinth & Bunker Collar ----
    const plinthProfile = [
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.42],
        [L.rPlinthTop + 0.08 * S, L.plinthH * 0.86],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthProfile, 8)));
    const plinthMesh = markNamedPart(makeMesh('obelisk_plinth', plinthGeo, matConcrete));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const deckPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarBaseW + 0.34 * S, 0.09 * S, L.collarBaseW + 0.34 * S, 0.03 * S, 2, 2.45));
    const deckPlate = makeMesh('obelisk_deck_plate', deckPlateGeo, matTrim);
    deckPlate.position.set(0, L.plinthH + 0.035 * S, 0);
    animGroup.add(deckPlate);

    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarBaseW, L.collarBaseH, L.collarBaseW, 0.06 * S, 2, 2.45, 0.84));
    const baseCollar = markNamedPart(makeMesh('obelisk_base_collar', baseCollarGeo, matArmor));
    baseCollar.position.set(0, L.plinthH + L.collarBaseH * 0.5 - 0.02 * S, 0);
    animGroup.add(baseCollar);

    // ---- 2. Main Tapered Monolithic Shaft & Corner Armor Spines ----
    const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.07 * S, 2, 2.4, L.shaftTaper));
    const shaftMesh = markNamedPart(makeMesh('obelisk_shaft', shaftGeo, matArmor));
    shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const botCorner = L.shaftBotW * 0.48;
    const topCorner = L.shaftTopW * 0.48;
    for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        makeStrutBetween(
            `shaft_spine_rail_${ci}`,
            [sx * botCorner, L.shaftBotY + 0.04 * S, sz * botCorner],
            [sx * topCorner, L.shaftTopY - 0.04 * S, sz * topCorner],
            [0.09 * S, 0.06 * S], matTrim, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        );
    }

    // ---- 3. Four Sloped Armored Buttresses & Bolt Rivets ----
    const buttressPts = [
        [0, 0],
        [0.64 * S, 0],
        [0.54 * S, 0.24 * S],
        [0.14 * S, 1.48 * S],
        [0, 1.56 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.28 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    const rivetGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.05 * S, 0.014 * S, 1, 2.4);
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5 + Math.PI * 0.25;
        const rootR = L.shaftBotW * 0.52;
        const bx = Math.sin(ang) * rootR;
        const bz = Math.cos(ang) * rootR;
        const bMesh = makeMesh(`obelisk_buttress_${bi + 1}`, buttressGeo, matTrim);
        bMesh.position.set(bx, L.plinthH - 0.02 * S, bz);
        bMesh.rotation.y = ang;
        animGroup.add(bMesh);

        const rvR = rootR + 0.36 * S;
        const rv = makeMesh(`buttress_rivet_${bi + 1}`, rivetGeo, matMetal);
        rv.position.set(Math.sin(ang) * rvR, L.plinthH + 0.22 * S, Math.cos(ang) * rvR);
        rv.rotation.y = ang;
        animGroup.add(rv);
    }
    buttressGeo.dispose();
    rivetGeo.dispose();

    // ---- 4. Front Recessed Armored Access Hatch (+Z) & 512px Faction Decal ----
    const hatchH = 0.86 * S;
    const hatchW = 0.68 * S;
    const hatchD = 0.22 * S;
    const hatchY = L.shaftBotY + 0.54 * S;
    const zWallFront = evalShaftHalfW(hatchY - hatchH * 0.5);
    const hatchGeo = makeRecessedPanel(hatchW, hatchH, hatchD, 0.08 * S, 0.11 * S, 0.018 * S);
    const hatchMesh = markNamedPart(makeMesh('obelisk_access_hatch', hatchGeo, matTrim));
    hatchMesh.position.set(0, hatchY, zWallFront + hatchD * 0.5 - 0.01 * S);
    animGroup.add(hatchMesh);

    const emblemMat = makeCanvasDecal('mat_obelisk_emblem', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.trim, primaryColor: pal.metal, accentColor: coreHex
        });
        ctx2d.fillStyle = coreHex;
        ctx2d.fillRect(w * 0.12, h * 0.78, w * 0.76, h * 0.08);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OBL-01', w * 0.5, h * 0.22, w * 0.72);
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.22, nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });
    mountSurfaceDecal('obelisk_hatch_badge', hatchMesh, emblemMat, [hatchW * 0.68, hatchH * 0.68], {
        face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup
    });

    // ---- 5. Rear (-Z) Heat-Sink Louvers & Coolant Manifold (Back-3/4 Polish) ----
    const ventY = L.shaftBotY + 0.72 * S;
    const zWallRear = evalShaftHalfW(ventY - 0.36 * S);
    const ventBay = markNamedPart(makeMesh('obelisk_rear_vent_bay', makeRecessedPanel(0.76 * S, 0.72 * S, 0.20 * S, 0.07 * S, 0.10 * S, 0.016 * S, { face: '-z' }), matTrim));
    ventBay.position.set(0, ventY, -(zWallRear + 0.08 * S));
    animGroup.add(ventBay);

    const finGeo = makeRoundedBox(0.56 * S, 0.05 * S, 0.10 * S, 0.01 * S, 1, 2.4);
    for (let fi = 0; fi < 4; fi++) {
        const fin = makeMesh(`rear_radiator_fin_${fi + 1}`, finGeo, matMetal);
        fin.position.set(0, ventY - 0.20 * S + fi * 0.13 * S, -(zWallRear + 0.13 * S));
        fin.rotation.x = 0.22;
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `rear_coolant_pipe_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.30 * S, L.plinthH + 0.12 * S, -(zWallRear + 0.18 * S)],
            [sgn * 0.24 * S, ventY + 0.30 * S, -(zWallRear + 0.12 * S)],
            0.042 * S, matCopper, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // ---- 6. Dynamic Stepped Charge Collars & Localized Emissive Bands ----
    for (let ri = 0; ri < L.ringCount; ri++) {
        const t = (ri + 1) / (L.ringCount + 1);
        const cy = L.shaftBotY + L.shaftH * (0.28 + t * 0.56);
        const halfW = evalShaftHalfW(cy);
        const collarW = halfW * 2 + 0.22 * S;
        const collarH = 0.24 * S;

        const collar = makeMesh(`charge_collar_${ri + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(collarW, collarH, collarW, 0.04 * S, 2, 2.45)), matTrim);
        collar.position.set(0, cy, 0);
        animGroup.add(collar);

        const glowBandW = halfW * 2 + 0.16 * S;
        const glowBand = makeMesh(`charge_glow_band_${ri + 1}`, makeRoundedBox(glowBandW, 0.065 * S, glowBandW, 0.016 * S, 1, 2.4), matCore, false);
        glowBand.position.set(0, cy + collarH * 0.5 + 0.028 * S, 0);
        animGroup.add(glowBand);

        const capW = halfW * 2 + 0.20 * S;
        const capCollar = makeMesh(`charge_collar_cap_${ri + 1}`, makeRoundedBox(capW, 0.09 * S, capW, 0.025 * S, 2, 2.5), matMetal);
        capCollar.position.set(0, cy + collarH * 0.5 + 0.098 * S, 0);
        animGroup.add(capCollar);
    }

    // ---- 7. Hero Asymmetry: Side Conduit Box + Optional Flanking Capacitor Pylons ----
    const sideBoxX = -(L.collarBaseW * 0.5 + 0.18 * S);
    const sideBox = markNamedPart(makeMesh('obelisk_relay_box', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.52 * S, 0.44 * S, 0.03 * S, 2, 2.45)), matTrim));
    sideBox.position.set(sideBoxX, L.plinthH + 0.28 * S, 0.24 * S);
    animGroup.add(sideBox);

    const statusLed = makeMesh('relay_status_led', makeRoundedBox(0.06 * S, 0.14 * S, 0.10 * S, 0.015 * S, 1, 2.4), matCore, false);
    statusLed.position.set(sideBoxX - 0.15 * S, L.plinthH + 0.36 * S, 0.24 * S);
    animGroup.add(statusLed);

    if (L.hasCapacitorPylons) {
        const pylonProfile = [
            [0, 0],
            [L.rPylon, 0],
            [L.rPylon * 0.94, L.pylonH * 0.22],
            [L.rPylon * 0.72, L.pylonH * 0.30],
            [L.rPylon * 0.72, L.pylonH * 0.74],
            [L.rPylon * 0.92, L.pylonH * 0.84],
            [L.rPylon * 0.64, L.pylonH],
            [0, L.pylonH]
        ];
        const pylonGeo = bakeConvexEdgeHighlight(makeLatheProfile(pylonProfile, 12));
        const coilRingGeo = makeLatheProfile([
            [0, 0], [L.rPylon * 0.88, 0], [L.rPylon * 0.94, 0.06 * S], [L.rPylon * 0.88, 0.12 * S], [0, 0.12 * S]
        ], 12);

        for (const sgn of [-1, 1]) {
            const px = sgn * L.pylonX;
            const pz = 0.06 * S;
            const pMesh = markNamedPart(makeMesh(`capacitor_pylon_${sgn > 0 ? 'l' : 'r'}`, pylonGeo, matTrim));
            pMesh.position.set(px, L.plinthH - 0.02 * S, pz);
            animGroup.add(pMesh);

            for (let ci = 0; ci < 2; ci++) {
                const coil = makeMesh(`pylon_coil_${sgn > 0 ? 'l' : 'r'}_${ci + 1}`, coilRingGeo, matCopper);
                coil.position.set(px, L.plinthH + 0.36 * S + ci * 0.22 * S, pz);
                animGroup.add(coil);
            }

            const pOrb = makeMesh(`pylon_cap_glow_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.05 * S, 2, 2.3), matCore, false);
            pOrb.position.set(px, L.plinthH + L.pylonH + 0.04 * S, pz);
            animGroup.add(pOrb);

            const conduitPts = [
                [px - sgn * 0.08 * S, L.plinthH + L.pylonH * 0.72, pz],
                [px - sgn * 0.34 * S, L.plinthH + L.pylonH * 0.96, pz],
                [sgn * (evalShaftHalfW(L.shaftBotY + 0.95 * S) - 0.04 * S), L.shaftBotY + 0.95 * S, pz]
            ];
            const conduit = makeMesh(`pylon_conduit_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(conduitPts, [0.055 * S, 0.048 * S, 0.045 * S], 10, 8), matMetal);
            animGroup.add(conduit);
        }
        pylonGeo.dispose();
        coilRingGeo.dispose();

        // Asymmetric rear-left tactical comm transformer (strictly below yawPivotY)
        const commX = 0.94 * S;
        const commZ = -0.96 * S;
        const commBase = markNamedPart(makeMesh('tactical_transformer_unit', bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.64 * S, 0.46 * S, 0.04 * S, 2, 2.45)), matArmor));
        commBase.position.set(commX, L.plinthH + 0.30 * S, commZ);
        animGroup.add(commBase);

        const mastTopY = Math.min(L.yawPivotY - 0.45 * S, L.plinthH + 1.72 * S);
        makeStrutBetween('comm_antenna_mast', [commX + 0.14 * S, L.plinthH + 0.58 * S, commZ - 0.08 * S], [commX + 0.14 * S, mastTopY, commZ - 0.08 * S], [0.032 * S, 0.018 * S], matMetal, { parent: animGroup, embed: 0.03 * S });
        const beaconTip = makeMesh('comm_beacon_tip', makeRoundedBox(0.08 * S, 0.10 * S, 0.08 * S, 0.025 * S, 1, 2.3), matCore, false);
        beaconTip.position.set(commX + 0.14 * S, mastTopY + 0.03 * S, commZ - 0.08 * S);
        animGroup.add(beaconTip);
    }

    // ---- 8. 360-Deg Rotary Emitter Crown (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yawPivotY, 0], {
        role: 'turret_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewProfile = [
        [0, -0.06 * S],
        [L.rSlew * 0.92, -0.06 * S],
        [L.rSlew, 0.04 * S],
        [L.rSlew * 0.94, L.slewH],
        [L.rSlew * 0.74, L.slewH + 0.08 * S],
        [0, L.slewH + 0.08 * S]
    ];
    const slewBase = markNamedPart(makeMesh('turret_slew_turntable', bakeConvexEdgeHighlight(makeLatheProfile(slewProfile, 16)), matMetal));
    turretYawPivot.add(slewBase);

    const cradleDeck = makeMesh('turret_emitter_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.24 * S, 0.96 * S, 0.05 * S, 2, 2.4)), matArmor);
    cradleDeck.position.set(0, L.slewH + 0.12 * S, -0.04 * S);
    turretYawPivot.add(cradleDeck);

    // Twin iconic curved obelisk focusing prongs flanking the prism core
    const prongPts = [
        [-0.24 * S, 0],
        [0.26 * S, 0],
        [0.20 * S, L.prongH * 0.42],
        [0.06 * S, L.prongH * 0.88],
        [-0.08 * S, L.prongH],
        [-0.18 * S, L.prongH * 0.82],
        [-0.28 * S, L.prongH * 0.36]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.16 * S, 0.024 * S, { axis: 'x', cornerRadius: 0.025 * S }));
    for (const sgn of [-1, 1]) {
        const prong = markNamedPart(makeMesh(`emitter_prong_${sgn > 0 ? 'l' : 'r'}`, prongGeo, matArmor));
        prong.position.set(sgn * L.prongSpanX, L.slewH + 0.14 * S, -0.02 * S);
        prong.rotation.z = sgn * 0.09;
        turretYawPivot.add(prong);

        const trimBar = makeMesh(`prong_conductor_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.06 * S, 0.68 * S, 0.12 * S, 0.015 * S, 1, 2.4), matCopper);
        trimBar.position.set(sgn * (L.prongSpanX - 0.10 * S), L.slewH + 0.66 * S, -0.02 * S);
        trimBar.rotation.z = sgn * 0.09;
        turretYawPivot.add(trimBar);
    }
    prongGeo.dispose();

    // Rear counterweight capacitor pack on turret (-Z)
    const counterPack = makeMesh('turret_counterweight_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.46 * S, 0.36 * S, 0.04 * S, 2, 2.45)), matTrim);
    counterPack.position.set(0, L.slewH + 0.38 * S, -0.48 * S);
    turretYawPivot.add(counterPack);

    const counterLed = makeMesh('turret_rear_charge_bar', makeRoundedBox(0.36 * S, 0.08 * S, 0.05 * S, 0.015 * S, 1, 2.4), matCore, false);
    counterLed.position.set(0, L.slewH + 0.46 * S, -0.66 * S);
    turretYawPivot.add(counterLed);

    // ---- 9. Spinning Gyro Focusing Ring (ring_outer_pivot) ----
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const ringPts = [];
    const ringSegs = 16;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
    }
    const gyroRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.042 * S, 24, 8, { closed: true, profile: 'rect', aspect: 1.4 }));
    const gyroRing = makeMesh('focus_gyro_ring', gyroRingGeo, matMetal);
    ringPivot.add(gyroRing);

    const nodeGeo = makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.02 * S, 1, 2.4);
    for (let ni = 0; ni < 4; ni++) {
        const na = ni * Math.PI * 0.5;
        const node = makeMesh(`gyro_emitter_node_${ni + 1}`, nodeGeo, matCopper);
        node.position.set(Math.cos(na) * L.rRing, 0, Math.sin(na) * L.rRing);
        ringPivot.add(node);
    }
    nodeGeo.dispose();

    // ---- 10. Levitating Faceted Prism Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYawPivot, [0, L.coreLocalY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        limitsMeters: { y: [-0.06 * S, 0.06 * S] },
        idleMotion: { bobAmpMeters: 0.04 * S, bobHz: 0.85, spinRpm: 36, spinAxis: 'y' }
    }));

    const crystalProfile = [
        [0, -L.coreH * 0.45],
        [L.rCore * 0.82, -L.coreH * 0.18],
        [L.rCore, 0.04 * S],
        [L.rCore * 0.62, L.coreH * 0.36],
        [0, L.coreH * 0.55]
    ];
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
    const crystalMesh = markNamedPart(makeMesh('obelisk_prism_core', crystalGeo, matCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    // ---- 11. Articulated Beam Emitter Lens (barrel_pitch_pivot -> recoil_pivot) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.coreLocalY, 0.34 * S], {
        role: 'barrel_pitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 12] }
    }));

    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0, 0.18 * S], {
        role: 'barrel_recoil', kind: 'prismatic_slide', order: 'XYZ', axes: ['z'], limitsMeters: { z: [-0.14 * S, 0] }
    }));

    const shroudProfile = [
        [0, -0.18 * S],
        [L.rLens * 1.38, -0.18 * S],
        [L.rLens * 1.46, 0.04 * S],
        [L.rLens * 1.24, 0.24 * S],
        [L.rLens * 0.96, 0.28 * S],
        [0, 0.28 * S]
    ];
    const shroudGeo = bakeConvexEdgeHighlight(makeLatheProfile(shroudProfile, 12));
    const shroudMesh = markNamedPart(makeMesh('beam_emitter_shroud', shroudGeo, matMetal));
    shroudMesh.rotation.x = Math.PI * 0.5;
    recoilPivot.add(shroudMesh);

    const emitterCoreMesh = makeMesh('beam_emitter_aperture', makeRoundedBox(L.rLens * 1.15, L.rLens * 1.15, 0.08 * S, 0.03 * S, 2, 2.3), matCore, false);
    emitterCoreMesh.position.set(0, 0, 0.22 * S);
    recoilPivot.add(emitterCoreMesh);

    const lensDomeGeo = makeLatheProfile([
        [0, 0], [L.rLens * 0.92, 0], [L.rLens * 0.84, 0.07 * S], [L.rLens * 0.45, 0.12 * S], [0, 0.14 * S]
    ], 14);
    const lensDome = makeMesh('beam_focus_lens', lensDomeGeo, matLens, false);
    lensDome.rotation.x = Math.PI * 0.5;
    lensDome.position.set(0, 0, 0.24 * S);
    recoilPivot.add(lensDome);

    // ---- 12. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinthTop + 0.12 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', turretYawPivot, [0, L.slewH + L.prongH + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('turret_muzzle', recoilPivot, [0, 0, 0.39 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.30 * S, L.plinthH + 0.22 * S, -(L.collarBaseW * 0.5 + 0.14 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.30 * S, L.plinthH + 0.22 * S, -(L.collarBaseW * 0.5 + 0.14 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([plinthMesh, baseCollar, shaftMesh], { name: 'col_obelisk_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(turretYawPivot, { name: 'col_obelisk_emitter', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}