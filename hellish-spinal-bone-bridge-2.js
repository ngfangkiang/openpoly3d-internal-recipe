// Asset: hellish_spinal_bone_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Archetype: #13 road_track_bridge (6.0m locked span) | Rig: static_diorama
// Sculpted basalt-and-bone spinal causeway, rib-cage parapet arches, and optional iron soul braziers.

export const meta = {
    id: 'hellish_spinal_bone_bridge',
    name: 'Hellish Spinal Bone Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_bridge_6m', 'tiling_surface'],
    sceneTags: ['bridge', 'bone', 'spine', 'hell', 'volcanic', 'dark_fantasy', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'charred_ossary', options: ['charred_ossary', 'bleached_catacomb', 'obsidian_brimstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.65, min: 0.35, max: 0.95, step: 0.15 },
        vertebraCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 6, step: 1 },
        hasSoulBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Charred Ossuary Span', values: { colorway: 'charred_ossary', accentColor: '', archHeight: 0.65, vertebraCount: 5, hasSoulBraziers: true, nightMode: false } },
        compact_min: { label: 'Low Bleached Crossing', values: { colorway: 'bleached_catacomb', accentColor: '', archHeight: 0.35, vertebraCount: 4, hasSoulBraziers: false, nightMode: false } },
        grand_max: { label: 'Towering Ribcage Arch', values: { colorway: 'charred_ossary', accentColor: '#FF5E1A', archHeight: 0.95, vertebraCount: 6, hasSoulBraziers: true, nightMode: false } },
        night_or_state: { label: 'Brimstone Hellfire Night', values: { colorway: 'obsidian_brimstone', accentColor: '#FF3B1F', archHeight: 0.80, vertebraCount: 5, hasSoulBraziers: true, nightMode: true } },
        alt_silhouette: { label: 'Wraithfire Bare Spine', values: { colorway: 'obsidian_brimstone', accentColor: '#00E5FF', archHeight: 0.50, vertebraCount: 6, hasSoulBraziers: false, nightMode: false } }
    },
    relatedAssets: ['obsidian_skull_gatehouse', 'volcanic_magma_viaduct_pier', 'chained_soul_brazier_pillar', 'ashen_bone_catapult'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['charred_ossary', 'bleached_catacomb', 'obsidian_brimstone'], 'charred_ossary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.35, 0.95, 0.65);
    const vertebraCount = clampInt(options.vertebraCount, 4, 6, 5);
    const hasSoulBraziers = options.hasSoulBraziers !== undefined ? Boolean(options.hasSoulBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, vertebraCount, hasSoulBraziers, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        charred_ossary: { basalt: '#2A272C', bone: '#CFC3AE', boneDark: '#8C7B68', iron: '#3A3E46', brass: '#B6833E', glow: '#FF5E1A' },
        bleached_catacomb: { basalt: '#3B3A40', bone: '#E6DEC8', boneDark: '#A89B84', iron: '#4B505A', brass: '#C99B4E', glow: '#FF9E2C' },
        obsidian_brimstone: { basalt: '#1E1B22', bone: '#9E9388', boneDark: '#5E534C', iron: '#2E323A', brass: '#9E6B38', glow: '#FF3B1F' }
    };
    const pal = PALETTES[colorway] || PALETTES.charred_ossary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        deckW: 4.16,
        deckH: 0.56,
        deckSlabH: 0.26,
        curbW: 0.46,
        curbRise: 0.18,
        curbBotY: 0.26,
        pierW: 0.62,
        pierD: 0.64,
        pierZ: 2.58,
        archH: archHeight,
        vertCount: vertebraCount,
        railH: 0.52,
        rKeel: 0.24,
        rRibBase: 0.115,
        rRibTip: 0.042,
        rEmber: 0.145
    });

    const matBasalt = makeMat('mat_bridge_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBone = makeMat('mat_bridge_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.62, metalness: 0.04,
        microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBoneDark = makeMat('mat_bridge_bone_dark', 'secondary_trim', {
        color: pal.boneDark, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matIron = makeMat('mat_bridge_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_bridge_hellfire', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_bridge_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
            ctx.lineTo(cx + Math.cos(a + 2.094) * rad * 0.72, cy + Math.sin(a + 2.094) * rad * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = pal.bone;
        ctx.font = `bold ${Math.round(w * 0.14)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IX', cx, cy, w * 0.36);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.charred_ossary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_basalt) matByName.mat_bridge_basalt.color.set(p.basalt);
        if (matByName.mat_bridge_bone) matByName.mat_bridge_bone.color.set(p.bone);
        if (matByName.mat_bridge_bone_dark) matByName.mat_bridge_bone_dark.color.set(p.boneDark);
        if (matByName.mat_bridge_iron) matByName.mat_bridge_iron.color.set(p.iron);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_hellfire) {
            matByName.mat_bridge_hellfire.color.set(g);
            setDayEmissive(matByName.mat_bridge_hellfire, g, 0.32);
            setNightEmissive(matByName.mat_bridge_hellfire, g, 1.55);
        }
        if (matByName.mat_bridge_rune_decal) {
            setDayEmissive(matByName.mat_bridge_rune_decal, g, 0.25);
            setNightEmissive(matByName.mat_bridge_rune_decal, g, 1.35);
        }
    });

    // Primary obsidian basalt bridge deck (flush Z = ±3.0m seams)
    const deckSlab = markNamedPart(makeMesh(
        'bridge_obsidian_deck',
        makeRoundedBox(L.deckW, L.deckSlabH, L.snap, 0.022, { segments: 1, smoothness: 2.4, flatAxes: ['z'] }),
        matBasalt
    ));
    deckSlab.position.set(0, L.deckH - L.deckSlabH * 0.5, 0);
    animGroup.add(deckSlab);

    // Mount two unobstructed ward sigils on left & right walking lanes
    mountSurfaceDecal('bridge_ward_sigil_l', deckSlab, matRuneDecal, [0.74, 0.74], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [1.32, 0.0], conformToSurface: 'auto'
    });
    mountSurfaceDecal('bridge_ward_sigil_r', deckSlab, matRuneDecal, [0.74, 0.74], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005, offsetUV: [-1.32, 0.0], conformToSurface: 'auto'
    });

    // Under-deck colossal curved spinal keel
    const keelPts = [];
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const z = -L.snap * 0.5 + u * L.snap;
        const sag = Math.sin(u * Math.PI) * 0.14;
        keelPts.push([0, L.deckH - L.deckSlabH - 0.12 + sag, z]);
    }
    const spineKeel = markNamedPart(makeMesh(
        'bridge_spinal_keel',
        makeTaperedTube(keelPts, [L.rKeel * 0.88, L.rKeel * 1.15, L.rKeel * 0.88], { tubularSeg: 14, radialSeg: 8, capEnds: true }),
        matBoneDark
    ));
    animGroup.add(spineKeel);

    // Curbs, recessed hellfire grates, iron parapet rails, and corner abutment piers
    const curbH = (L.deckH + L.curbRise) - L.curbBotY;
    const curbY = L.curbBotY + curbH * 0.5;
    const curbXAbs = L.deckW * 0.5 + L.curbW * 0.5 - 0.02;
    const railY = L.deckH + L.curbRise + L.railH;

    const grateGeo = makeRecessedPanel(0.46, 0.06, 0.68, 0.05, 0.04, 0.008, { upAxis: '+y' });
    const grateCoreGeo = makeRoundedBox(0.32, 0.018, 0.52, 0.004, 1, 2.5);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.11, L.snap, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }));
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.deckH + L.curbRise + 0.18, L.pierD, 0.03, 2, 2.3));
    const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.10, 0.11, L.pierD + 0.10, 0.022, 1, 2.4));
    const pierPlinthGeo = makeRoundedBox(L.pierW + 0.16, 0.14, L.pierD + 0.16, 0.024, 1, 2.3);

    const bowlProfile = [
        [0, 0], [0.12, 0], [0.15, 0.06], [0.10, 0.12],
        [0.24, 0.24], [0.28, 0.34], [0.24, 0.36], [0.18, 0.26], [0, 0.22]
    ];
    const brazierBowlGeo = hasSoulBraziers ? bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 10)) : null;
    const emberGeo = hasSoulBraziers ? makeFaceted(makeSmoothBlob(L.rEmber, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleY: 1.18, seed: 13 })) : null;
    const clawProngGeo = hasSoulBraziers ? makeTaperedTube([[0, 0, 0], [0.05, 0.12, 0], [0.02, 0.24, 0]], [0.032, 0.022, 0.009], { tubularSeg: 5, radialSeg: 5, capEnds: true }) : null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curb = markNamedPart(makeMesh(
            `bridge_curb_${tag}`,
            makeRoundedBox(L.curbW, curbH, L.snap, 0.022, { segments: 1, smoothness: 2.3, flatAxes: ['z'] }),
            matBoneDark
        ));
        curb.position.set(sgn * curbXAbs, curbY, 0);
        animGroup.add(curb);

        const rail = markNamedPart(makeMesh(`bridge_iron_rail_${tag}`, railGeo, matIron));
        rail.position.set(sgn * (L.deckW * 0.5 + 0.24), railY, 0);
        animGroup.add(rail);

        const grate = markNamedPart(makeMesh(`bridge_magma_grate_${tag}`, grateGeo, matIron));
        grate.position.set(sgn * 1.48, L.deckH - 0.018, sgn * 1.45);
        animGroup.add(grate);

        const grateGlow = makeMesh(`bridge_grate_ember_${tag}`, grateCoreGeo, matGlow, false);
        grateGlow.position.set(sgn * 1.48, L.deckH - 0.032, sgn * 1.45);
        animGroup.add(grateGlow);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'r';
            const px = sgn * curbXAbs;
            const pz = zSgn * L.pierZ;
            const pierH = L.deckH + L.curbRise + 0.18;

            const plinth = makeMesh(`bridge_pier_plinth_${zTag}${tag}`, pierPlinthGeo, matBasalt);
            plinth.position.set(px, 0.07, pz);
            animGroup.add(plinth);

            const pier = markNamedPart(makeMesh(`bridge_pier_${zTag}${tag}`, pierGeo, matBasalt));
            pier.position.set(px, pierH * 0.5, pz);
            animGroup.add(pier);

            const cap = makeMesh(`bridge_pier_cap_${zTag}${tag}`, pierCapGeo, matBone);
            cap.position.set(px, pierH + 0.04, pz);
            animGroup.add(cap);

            // Diagonal forged-iron buttress strut locking pier to under-deck keel
            makeStrutBetween(
                `pier_keel_strut_${zTag}${tag}`,
                [px - sgn * 0.14, 0.22, pz],
                [sgn * 0.20, L.deckH - L.deckSlabH - 0.04, pz * 0.86],
                [0.055, 0.048], matIron, { embed: 0.04, radialSeg: 6, parent: animGroup }
            );

            if (hasSoulBraziers && brazierBowlGeo && emberGeo && clawProngGeo) {
                const topY = pierH + 0.085;
                const bowl = markNamedPart(makeMesh(`soul_brazier_${zTag}${tag}`, brazierBowlGeo, matIron));
                bowl.position.set(px, topY, pz);
                animGroup.add(bowl);

                const ember = makeMesh(`soul_brazier_core_${zTag}${tag}`, emberGeo, matGlow, false);
                ember.position.set(px, topY + 0.34, pz);
                animGroup.add(ember);

                for (let c = 0; c < 3; c++) {
                    const ang = (c / 3) * Math.PI * 2 + sgn * 0.35;
                    const prong = makeMesh(`brazier_claw_${zTag}${tag}_${c}`, clawProngGeo, matBone);
                    prong.position.set(px + Math.cos(ang) * 0.20, topY + 0.24, pz + Math.sin(ang) * 0.20);
                    prong.rotation.y = -ang;
                    animGroup.add(prong);
                }
            }
        }
    }

    grateGeo.dispose();
    grateCoreGeo.dispose();
    railGeo.dispose();
    pierGeo.dispose();
    pierCapGeo.dispose();
    pierPlinthGeo.dispose();
    if (brazierBowlGeo) brazierBowlGeo.dispose();
    if (emberGeo) emberGeo.dispose();
    if (clawProngGeo) clawProngGeo.dispose();

    // Sculpted spinal vertebrae causeway plates, fissure vents, ventral spikes & curving ribcage arches
    const stepZ = L.snap / L.vertCount;
    const plateLen = stepZ * 0.62;
    const vertPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.24, 0.056, plateLen, 0.016, 1, 2.3));
    const vertWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.036, plateLen * 0.44, 0.012, 1, 2.3));
    const fissureGeo = makeRoundedBox(0.84, 0.022, stepZ * 0.16, 0.004, 1, 2.5);
    const centrumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.34, plateLen * 0.66, 0.045, 1, 2.2));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.22, 0.26, 0.02, 1, 2.4));
    const rivetGeo = makeRoundedBox(0.06, 0.06, 0.06, 0.014, 1, 2.5);
    const ventralSpikeGeo = makeTaperedTube([[0, 0, 0], [0, -0.22, -0.06], [0, -0.40, -0.14]], [0.095, 0.055, 0.016], { tubularSeg: 6, radialSeg: 6, capEnds: true });

    for (let i = 0; i < L.vertCount; i++) {
        const u = (i + 0.5) / L.vertCount;
        const vz = -L.snap * 0.5 + u * L.snap;
        const archFactor = 0.72 + 0.28 * Math.sin(u * Math.PI);
        const microTilt = (rand() - 0.5) * 0.035;

        const plate = markNamedPart(makeMesh(`vertebra_plate_${i + 1}`, vertPlateGeo, matBone));
        plate.position.set(0, L.deckH + 0.024, vz);
        plate.rotation.y = microTilt;
        animGroup.add(plate);

        const wing = makeMesh(`vertebra_transverse_${i + 1}`, vertWingGeo, matBoneDark);
        wing.position.set(0, L.deckH + 0.014, vz);
        animGroup.add(wing);

        const centrum = makeMesh(`vertebra_centrum_${i + 1}`, centrumGeo, matBone);
        centrum.position.set(0, L.deckH - L.deckSlabH - 0.14 + Math.sin(u * Math.PI) * 0.12, vz);
        animGroup.add(centrum);

        const vSpike = makeMesh(`vertebra_ventral_spike_${i + 1}`, ventralSpikeGeo, matBoneDark);
        vSpike.position.set(0, L.deckH - L.deckSlabH - 0.24 + Math.sin(u * Math.PI) * 0.12, vz);
        animGroup.add(vSpike);

        if (i < L.vertCount - 1) {
            const fz = vz + stepZ * 0.5;
            const fissure = makeMesh(`spine_magma_fissure_${i + 1}`, fissureGeo, matGlow, false);
            fissure.position.set(0, L.deckH + 0.008, fz);
            animGroup.add(fissure);
        }

        // Left & Right sweeping rib-cage arches + forged iron clamps
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ribRise = (0.78 + L.archH * 1.05) * archFactor;
            const ribOut = 0.24 + L.archH * 0.22;
            const ribBaseX = sgn * (L.deckW * 0.5 + 0.20);
            const ribBaseY = L.deckH + L.curbRise - 0.04;

            const ribPts = [
                [ribBaseX - sgn * 0.06, ribBaseY - 0.08, vz],
                [ribBaseX + sgn * ribOut * 0.72, ribBaseY + ribRise * 0.36, vz],
                [ribBaseX + sgn * ribOut, ribBaseY + ribRise * 0.72, vz + sgn * 0.04],
                [ribBaseX + sgn * ribOut * 0.34, ribBaseY + ribRise, vz + sgn * 0.06],
                [ribBaseX - sgn * 0.18, ribBaseY + ribRise * 1.04, vz + sgn * 0.04]
            ];
            const ribGeo = makeTaperedTube(ribPts, [L.rRibBase, L.rRibBase * 0.92, L.rRibBase * 0.74, L.rRibTip * 1.35, L.rRibTip], {
                tubularSeg: 9, radialSeg: 7, capEnds: true
            });
            const ribMesh = markNamedPart(makeMesh(`rib_arch_${tag}_${i + 1}`, ribGeo, matBone));
            animGroup.add(ribMesh);

            const clampMesh = makeMesh(`rib_iron_clamp_${tag}_${i + 1}`, clampGeo, matIron);
            clampMesh.position.set(ribBaseX + sgn * 0.04, ribBaseY + 0.06, vz);
            animGroup.add(clampMesh);

            const rivetMesh = makeMesh(`rib_brass_rivet_${tag}_${i + 1}`, rivetGeo, matBrass);
            rivetMesh.position.set(ribBaseX + sgn * 0.16, railY, vz);
            animGroup.add(rivetMesh);
        }
    }

    vertPlateGeo.dispose();
    vertWingGeo.dispose();
    fissureGeo.dispose();
    centrumGeo.dispose();
    clampGeo.dispose();
    rivetGeo.dispose();
    ventralSpikeGeo.dispose();

    // Modular 6.0m road/bridge sockets & analytical physics colliders
    addSocket('entry_port', animGroup, [0, L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });

    addAutoCollider(deckSlab, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_rib_parapet_l', type: 'box', parentNode: animGroup,
        center: [curbXAbs, L.deckH + 0.58, 0], halfExtents: [0.34, 0.58, L.snap * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_rib_parapet_r', type: 'box', parentNode: animGroup,
        center: [-curbXAbs, L.deckH + 0.58, 0], halfExtents: [0.34, 0.58, L.snap * 0.5], layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}