// Asset: siege_spike_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m fortified palisade & cheval-de-frise siege spike fence with rear A-frame buttresses, iron tips, and watch brazier.

export const meta = {
    id: 'siege_spike_fence',
    name: 'Siege Spike Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'defensive_barricade', 'tiling_wall'],
    sceneTags: ['siege', 'fence', 'spike', 'barricade', 'palisade', 'medieval', 'modular', 'fortification'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_oak', options: ['ironclad_oak', 'charred_siege', 'frost_palisade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fenceHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        spikeCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasIronReinforcement: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Ironclad Siege Palisade',
            values: { colorway: 'ironclad_oak', accentColor: '', fenceHeight: 1.8, spikeCount: 5, hasIronReinforcement: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Timber Stakes',
            values: { colorway: 'ironclad_oak', accentColor: '', fenceHeight: 1.4, spikeCount: 3, hasIronReinforcement: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Spiked Bastion',
            values: { colorway: 'charred_siege', accentColor: '', fenceHeight: 2.2, spikeCount: 7, hasIronReinforcement: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Brazier',
            values: { colorway: 'charred_siege', accentColor: '#FF7B29', fenceHeight: 2.0, spikeCount: 5, hasIronReinforcement: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Timber Barricade',
            values: { colorway: 'frost_palisade', accentColor: '#38BDF8', fenceHeight: 1.6, spikeCount: 7, hasIronReinforcement: false, nightMode: false }
        }
    },
    relatedAssets: ['siege_watch_gate', 'wooden_arrow_mantlet', 'spiked_corner_bastion', 'iron_camp_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_oak', 'charred_siege', 'frost_palisade'], 'ironclad_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fenceHeight = clamp(options.fenceHeight, 1.4, 2.2, 1.8);
    const rawSpikes = clampInt(options.spikeCount, 3, 7, 5);
    const spikeCount = rawSpikes % 2 === 0 ? rawSpikes + 1 : rawSpikes;
    const hasIronReinforcement = options.hasIronReinforcement !== undefined ? Boolean(options.hasIronReinforcement) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, fenceHeight, spikeCount, hasIronReinforcement, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ironclad_oak: {
            wood: '#8C5E35',
            woodDark: '#5E3B1E',
            stone: '#737B86',
            iron: '#3A414A',
            brass: '#C9963E',
            ember: '#FF9E2C'
        },
        charred_siege: {
            wood: '#5A4334',
            woodDark: '#3B2B22',
            stone: '#585F6A',
            iron: '#2E343C',
            brass: '#B87D36',
            ember: '#FF6B2B'
        },
        frost_palisade: {
            wood: '#8E8477',
            woodDark: '#635C54',
            stone: '#8C97A4',
            iron: '#44505E',
            brass: '#9AAEC2',
            ember: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_oak;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        wallW: 2.0,
        fenceH: fenceHeight,
        plinthH: 0.22,
        plinthD: 0.44,
        postX: 0.87,
        postW: 0.21,
        postD: 0.22,
        postH: fenceHeight + 0.08,
        railZ: -0.04,
        railH: 0.14,
        railD: 0.13,
        lowerRailY: 0.46,
        upperRailY: fenceHeight * 0.64,
        rStake: 0.068,
        rSpike: 0.048,
        spikeLen: 0.92,
        spikePitchRad: 0.84,
        braceFootZ: -0.46,
        rBrazier: 0.088,
        rRing: 0.056
    });

    const smooth = roleProfile.smoothness || 2.4;
    const matWood = makeMat('mat_fence_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        aoYRange: [0, L.postH], weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWoodDark = makeMat('mat_fence_dark_wood', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.03,
        aoYRange: [0, L.postH], weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStone = makeMat('mat_fence_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.postH], weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matIron = makeMat('mat_fence_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_fence_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matEmber = makeMat('mat_fence_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.35,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#2B2F36';
        ctx.fillRect(26, 26, w - 52, h - 52);

        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(48, h - 42);
        ctx.lineTo(w * 0.5, 44);
        ctx.lineTo(w - 48, h - 42);
        ctx.stroke();

        ctx.strokeStyle = '#E5ECF4';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.30, h * 0.72);
        ctx.lineTo(w * 0.70, h * 0.30);
        ctx.moveTo(w * 0.70, h * 0.72);
        ctx.lineTo(w * 0.30, h * 0.30);
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.51, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_oak;
        const em = rHex(applied.accentColor, p.ember);
        if (matByName.mat_fence_wood) matByName.mat_fence_wood.color.set(p.wood);
        if (matByName.mat_fence_dark_wood) matByName.mat_fence_dark_wood.color.set(p.woodDark);
        if (matByName.mat_fence_stone) matByName.mat_fence_stone.color.set(p.stone);
        if (matByName.mat_fence_iron) matByName.mat_fence_iron.color.set(p.iron);
        if (matByName.mat_fence_brass) matByName.mat_fence_brass.color.set(p.brass);
        if (matByName.mat_fence_ember) {
            matByName.mat_fence_ember.color.set(em);
            setDayEmissive(matByName.mat_fence_ember, em, 0.35);
            setNightEmissive(matByName.mat_fence_ember, em, 1.65);
        }
    });

    // 1. Continuous 2.000m Stone Ground Plinth (flat X mating faces for seamless tiling)
    const plinth = markNamedPart(makeMesh(
        'fence_stone_plinth',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbSpecs = [
        [-0.56, 0.09, L.plinthD * 0.5 + 0.008, 0.34, 0.16],
        [0.12, 0.085, L.plinthD * 0.5 + 0.008, 0.38, 0.15],
        [0.54, 0.09, -(L.plinthD * 0.5 + 0.008), 0.32, 0.16],
        [-0.22, 0.085, -(L.plinthD * 0.5 + 0.008), 0.36, 0.15]
    ];
    for (let i = 0; i < curbSpecs.length; i++) {
        const [cx, cy, cz, cw, ch] = curbSpecs[i];
        const curb = makeMesh(`plinth_curb_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(cw, ch, 0.036, 0.010, 1, 2.5)), matStone);
        curb.position.set(cx, cy, cz);
        animGroup.add(curb);
    }

    // 2. Continuous 2.000m Horizontal Timber Rails (flush at x = ±1.000m)
    const railGeo = makeRoundedBox(L.wallW, L.railH, L.railD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const lowerRail = markNamedPart(makeMesh('fence_rail_lower', railGeo, matWoodDark));
    lowerRail.position.set(0, L.lowerRailY, L.railZ);
    const upperRail = markNamedPart(makeMesh('fence_rail_upper', railGeo, matWoodDark));
    upperRail.position.set(0, L.upperRailY, L.railZ);
    animGroup.add(lowerRail, upperRail);
    railGeo.dispose();

    // 3. Corner Bastion Posts (strictly inset within |x| <= 0.994m to avoid inter-tile Z-fighting)
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - 0.08, L.postD, 0.018, 2, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.115, -0.115], [0.115, -0.115], [0.115, 0.115], [-0.115, 0.115]],
        0.072, 0.016, { axis: 'y', cornerRadius: 0.016 }
    ));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.068, L.postD + 0.028, 0.010, 1, 2.6));
    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.018, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWood));
        post.position.set(px, (L.postH - 0.08) * 0.5 + 0.06, L.railZ);
        animGroup.add(post);

        const cap = markNamedPart(makeMesh(`post_cap_${tag}`, capGeo, matWoodDark));
        cap.position.set(px, L.postH - 0.01, L.railZ);
        animGroup.add(cap);

        const baseSock = makeMesh(`post_base_collar_${tag}`, collarGeo, matIron);
        baseSock.position.set(px, L.plinthH + 0.036, L.railZ);
        animGroup.add(baseSock);

        if (hasIronReinforcement) {
            const topBand = makeMesh(`post_top_band_${tag}`, collarGeo, matIron);
            topBand.position.set(px, L.postH - 0.16, L.railZ);
            animGroup.add(topBand);

            for (const fz of [-1, 1]) {
                const rivet = makeMesh(`post_rivet_${tag}_${fz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
                rivet.rotation.x = Math.PI * 0.5;
                rivet.position.set(px, L.postH - 0.16, L.railZ + fz * (L.postD * 0.5 + 0.016));
                animGroup.add(rivet);
            }
        }
    }
    postGeo.dispose();
    capGeo.dispose();
    collarGeo.dispose();

    // 4. Vertical Sharpened Palisade Stakes
    const innerSpan = 1.28;
    const stakeStep = spikeCount > 1 ? innerSpan / (spikeCount - 1) : 0;
    const stakeTipGeo = makeLatheProfile([
        [0, 0.0],
        [L.rStake * 0.94, 0.0],
        [L.rStake * 0.88, 0.08],
        [L.rStake * 0.42, 0.24],
        [0, 0.34]
    ], 8);

    for (let i = 0; i < spikeCount; i++) {
        const sx = spikeCount === 1 ? 0 : -innerSpan * 0.5 + i * stakeStep;
        const hJitter = (rand() - 0.5) * 0.14;
        const stakeH = L.fenceH - 0.10 + hJitter;
        const rBase = L.rStake * (0.94 + rand() * 0.12);
        const stakeGeo = makeLatheProfile([
            [0, 0.0],
            [rBase * 1.06, 0.0],
            [rBase, stakeH * 0.72],
            [rBase * 0.90, stakeH * 0.80],
            [rBase * 0.46, stakeH * 0.92],
            [0, stakeH]
        ], 8);
        const stake = markNamedPart(makeMesh(`palisade_stake_${i + 1}`, stakeGeo, i % 2 === 0 ? matWood : matWoodDark));
        stake.position.set(sx, 0.10, L.railZ + 0.008);
        stake.rotation.z = (rand() - 0.5) * 0.045;
        stake.rotation.x = (rand() - 0.5) * 0.035;
        animGroup.add(stake);
        stakeGeo.dispose();

        if (hasIronReinforcement) {
            const tip = makeMesh(`stake_iron_tip_${i + 1}`, stakeTipGeo, matIron);
            tip.position.set(sx, 0.10 + stakeH - 0.31, L.railZ + 0.008);
            tip.rotation.z = stake.rotation.z;
            tip.rotation.x = stake.rotation.x;
            animGroup.add(tip);
        }
    }
    stakeTipGeo.dispose();

    // 5. Forward-Angled Cheval-de-Frise Siege Spikes
    const forwardCount = Math.max(3, spikeCount - 2);
    const fwdSpan = 1.18;
    const fwdStep = forwardCount > 1 ? fwdSpan / (forwardCount - 1) : 0;
    const fwdSpikeGeo = makeLatheProfile([
        [0, -0.14],
        [L.rSpike * 1.08, -0.14],
        [L.rSpike * 1.02, 0.22],
        [L.rSpike * 0.86, 0.56],
        [L.rSpike * 0.36, 0.78],
        [0, L.spikeLen]
    ], 8);
    const fwdIronHeadGeo = makeLatheProfile([
        [0, 0.0],
        [L.rSpike * 0.92, 0.0],
        [L.rSpike * 0.78, 0.08],
        [L.rSpike * 0.32, 0.24],
        [0, 0.35]
    ], 8);
    const socketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, 0.15, 0.15, 0.012, 1, 2.5));

    for (let i = 0; i < forwardCount; i++) {
        const fx = forwardCount === 1 ? 0 : -fwdSpan * 0.5 + i * fwdStep;
        const fy = L.lowerRailY + 0.04 + (i % 2 === 0 ? 0.02 : -0.02);
        const pitch = L.spikePitchRad + (rand() - 0.5) * 0.08;
        const yaw = (rand() - 0.5) * 0.08;

        const mountSocket = makeMesh(`spike_socket_${i + 1}`, socketGeo, hasIronReinforcement ? matIron : matWoodDark);
        mountSocket.position.set(fx, fy, L.railZ + 0.045);
        animGroup.add(mountSocket);

        const spike = markNamedPart(makeMesh(`siege_spike_${i + 1}`, fwdSpikeGeo, matWood));
        spike.position.set(fx, fy, L.railZ + 0.03);
        spike.rotation.set(pitch, yaw, 0);
        animGroup.add(spike);

        if (hasIronReinforcement) {
            const headDist = L.spikeLen - 0.33;
            const head = makeMesh(`siege_spike_head_${i + 1}`, fwdIronHeadGeo, matIron);
            head.position.set(
                fx + Math.sin(yaw) * Math.sin(pitch) * headDist,
                fy + Math.cos(pitch) * headDist,
                L.railZ + 0.03 + Math.cos(yaw) * Math.sin(pitch) * headDist
            );
            head.rotation.set(pitch, yaw, 0);
            animGroup.add(head);
        }
    }
    fwdSpikeGeo.dispose();
    fwdIronHeadGeo.dispose();
    socketGeo.dispose();

    // 6. Iron Reinforcement Straps on Front/Back Rails
    if (hasIronReinforcement) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.048, L.railD + 0.028, 0.008, 1, 2.6));
        const strapLow = makeMesh('rail_iron_strap_lower', strapGeo, matIron);
        strapLow.position.set(0, L.lowerRailY, L.railZ);
        const strapHigh = makeMesh('rail_iron_strap_upper', strapGeo, matIron);
        strapHigh.position.set(0, L.upperRailY, L.railZ);
        animGroup.add(strapLow, strapHigh);
        strapGeo.dispose();
    }

    // 7. Rear Diagonal A-Frame Buttresses & Footing Chocks (Back-3/4 & Top-Down Detail)
    const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.16, 0.24, 0.014, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * 0.56;
        const chock = markNamedPart(makeMesh(`rear_chock_${tag}`, chockGeo, matStone));
        chock.position.set(bx, 0.08, L.braceFootZ);
        animGroup.add(chock);

        const brace = markNamedPart(makeStrutBetween(
            `rear_brace_${tag}`,
            [bx, L.upperRailY - 0.02, L.railZ - 0.03],
            [bx, 0.10, L.braceFootZ + 0.02],
            [0.056, 0.064],
            matWoodDark,
            { embed: 0.025, radialSeg: 8 }
        ));
        animGroup.add(brace);

        const gusset = makeMesh(`rear_gusset_${tag}`, makeRoundedBox(0.14, 0.12, 0.10, 0.010, 1, 2.5), matIron);
        gusset.position.set(bx, L.upperRailY - 0.02, L.railZ - 0.09);
        animGroup.add(gusset);
    }
    chockGeo.dispose();

    const rearTie = markNamedPart(makeMesh('rear_tie_plank', makeRoundedBox(1.36, 0.10, 0.056, 0.010, 1, 2.5), matWood));
    rearTie.position.set(0, L.lowerRailY * 0.82, L.braceFootZ * 0.62);
    animGroup.add(rearTie);

    // 8. Front Garrison Crest Plaque + Surface Decal
    const plaque = markNamedPart(makeMesh(
        'garrison_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.28, 0.044, 0.012, 2, 2.5)),
        hasIronReinforcement ? matIron : matWoodDark
    ));
    plaque.position.set(0, L.upperRailY, L.railZ + L.railD * 0.5 + 0.028);
    animGroup.add(plaque);

    mountSurfaceDecal('siege_crest_decal', plaque, matCrestDecal, [0.28, 0.21], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    // 9. Asymmetric Hero Focal Accents: Left Post Watch Brazier + Right Post Iron Shackle Ring
    if (hasIronReinforcement) {
        const bowlGeo = makeLatheProfile([
            [0, 0.0],
            [0.058, 0.0],
            [L.rBrazier, 0.09],
            [L.rBrazier * 1.06, 0.14],
            [L.rBrazier * 0.86, 0.14],
            [0, 0.07]
        ], 10);
        const brazier = markNamedPart(makeMesh('watch_brazier_bowl', bowlGeo, matIron));
        brazier.position.set(L.postX, L.postH + 0.02, L.railZ);
        animGroup.add(brazier);
        bowlGeo.dispose();

        const emberCore = markNamedPart(makeMesh('watch_brazier_ember', makeFaceted(new THREE.OctahedronGeometry(0.064, 0)), matEmber, false));
        emberCore.position.set(L.postX, L.postH + 0.17, L.railZ);
        animGroup.add(emberCore);
    }

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.013, 6, 12);
    const shackleRing = markNamedPart(makeMesh('post_shackle_ring_r', ringGeo, matIron));
    shackleRing.position.set(-L.postX, L.upperRailY, L.railZ + L.postD * 0.5 + 0.024);
    animGroup.add(shackleRing);
    ringGeo.dispose();
    rivetGeo.dispose();

    // 10. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });

    addAutoCollider([plinth, lowerRail, upperRail], {
        name: 'col_fence_body',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addCollider({
        name: 'col_siege_spikes_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.lowerRailY + 0.24, 0.34],
        rot: [L.spikePitchRad, 0, 0],
        halfExtents: [0.68, 0.42, 0.14],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_rear_braces',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.upperRailY * 0.48, -0.28],
        halfExtents: [0.68, L.upperRailY * 0.48, 0.20],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}