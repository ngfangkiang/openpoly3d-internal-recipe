// Asset: viking_palisade_fence | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m seamless grid-locked Nordic palisade fence)

export const meta = {
    id: 'viking_palisade_fence',
    name: 'Viking Palisade Fence',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    uvLayout: 'tiling',
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'perimeter_barrier', 'tiling_fence'],
    sceneTags: ['viking', 'nordic', 'fence', 'palisade', 'modular', 'medieval', 'wood'],
    region: ['nordic'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_pine', options: ['nordic_pine', 'charred_oak', 'frost_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 1.65, min: 1.25, max: 2.25, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pointed_stakes', options: ['pointed_stakes', 'iron_spikes', 'rune_caps'] },
        hasWarShield: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Nordic Palisade Hero',
            values: { colorway: 'nordic_pine', accentColor: '', wallHeight: 1.65, topTrimStyle: 'pointed_stakes', hasWarShield: true, hasLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Stockade',
            values: { colorway: 'nordic_pine', accentColor: '', wallHeight: 1.25, topTrimStyle: 'pointed_stakes', hasWarShield: false, hasLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Spiked Fortress Fence',
            values: { colorway: 'charred_oak', accentColor: '', wallHeight: 2.25, topTrimStyle: 'iron_spikes', hasWarShield: true, hasLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Palisade',
            values: { colorway: 'charred_oak', accentColor: '#FF9E2C', wallHeight: 1.85, topTrimStyle: 'rune_caps', hasWarShield: true, hasLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Rune Boundary',
            values: { colorway: 'frost_birch', accentColor: '#00E5FF', wallHeight: 1.65, topTrimStyle: 'rune_caps', hasWarShield: false, hasLantern: true, nightMode: false }
        }
    },
    relatedAssets: ['viking_palisade_gate', 'viking_watch_tower', 'viking_corner_bastion', 'viking_longhouse_hall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_pine', 'charred_oak', 'frost_birch'], 'nordic_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 1.25, 2.25, 1.65);
    const topTrimStyle = pick(options.topTrimStyle, ['pointed_stakes', 'iron_spikes', 'rune_caps'], 'pointed_stakes');
    const hasWarShield = options.hasWarShield !== undefined ? Boolean(options.hasWarShield) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWarShield, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        nordic_pine: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            stone: '#767E8A',
            iron: '#363D47',
            brass: '#D4A24C',
            rope: '#B89B6E',
            shieldBg: '#C93B4B',
            shieldTrim: '#FFF6E5',
            flame: '#FF9E2C'
        },
        charred_oak: {
            wood: '#5E422C',
            woodDark: '#3E2A1B',
            stone: '#58606B',
            iron: '#2C323B',
            brass: '#C9953E',
            rope: '#9B825B',
            shieldBg: '#2F5DA8',
            shieldTrim: '#E8D5B5',
            flame: '#FF9E2C'
        },
        frost_birch: {
            wood: '#A69580',
            woodDark: '#6E6256',
            stone: '#8B96A3',
            iron: '#3D4856',
            brass: '#B8C4D0',
            rope: '#C9B99B',
            shieldBg: '#2F6FD6',
            shieldTrim: '#EEF5FB',
            flame: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_pine;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallHeight,
        plinthH: 0.24,
        plinthD: 0.36,
        postX: 0.86,
        postW: 0.21,
        postD: 0.21,
        stakeCount: 7,
        rStake: 0.082,
        lowerBeamY: 0.44,
        upperBeamY: Math.max(0.92, wallHeight - 0.44),
        beamH: 0.125,
        beamD: 0.082,
        beamZ: -0.135,
        rShield: 0.30,
        shieldY: Math.min(wallHeight - 0.50, Math.max(0.74, wallHeight * 0.54)),
        shieldZ: 0.125,
        lanternX: 0.86,
        lanternY: Math.max(1.02, wallHeight - 0.34),
        lanternZ: 0.255,
        rLantern: 0.085
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matStone = makeMat('mat_viking_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallHeight]
    });
    const matWood = makeMat('mat_viking_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.wallHeight]
    });
    const matWoodDark = makeMat('mat_viking_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.70, metalness: 0.03,
        microTexture: true, microKind: 'bark', aoYRange: [0, L.wallHeight]
    });
    const matRope = makeMat('mat_viking_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.86, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matIron = makeMat('mat_viking_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_viking_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_viking_glass', 'glass_clear', {
        color: '#FFE5B4', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matFlame = makeMat('mat_viking_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matShieldDecal = makeCanvasDecal('mat_viking_shield_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;

        ctx.fillStyle = pal.shieldBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        // Swirling Nordic spiral wedges
        ctx.fillStyle = pal.shieldTrim;
        for (let i = 0; i < 4; i++) {
            const a0 = i * Math.PI * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, rMax * 0.94, a0, a0 + Math.PI * 0.25);
            ctx.closePath();
            ctx.fill();
        }

        // Wood plank seams
        ctx.strokeStyle = 'rgba(30, 18, 10, 0.32)';
        ctx.lineWidth = 4;
        for (let k = -2; k <= 2; k++) {
            const xLine = cx + k * (w * 0.15);
            ctx.beginPath();
            ctx.moveTo(xLine, cy - rMax);
            ctx.lineTo(xLine, cy + rMax);
            ctx.stroke();
        }

        // Outer rune border ring
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        // Center forged iron boss trompe-l'oeil + rivets (unobstructed decal surface)
        const bossGrad = ctx.createRadialGradient(cx - 16, cy - 16, 8, cx, cy, rMax * 0.30);
        bossGrad.addColorStop(0, '#9DA8B6');
        bossGrad.addColorStop(0.55, '#4A525E');
        bossGrad.addColorStop(1, '#222730');
        ctx.fillStyle = bossGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.30, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#1B2028';
        ctx.lineWidth = 6;
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        for (let r = 0; r < 8; r++) {
            const ang = (r / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rMax * 0.24, cy + Math.sin(ang) * rMax * 0.24, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 512, clipCircle: true, roughness: 0.62, metalness: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_pine;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_viking_wood) matByName.mat_viking_wood.color.set(p.wood);
        if (matByName.mat_viking_wood_dark) matByName.mat_viking_wood_dark.color.set(p.woodDark);
        if (matByName.mat_viking_stone) matByName.mat_viking_stone.color.set(p.stone);
        if (matByName.mat_viking_iron) matByName.mat_viking_iron.color.set(p.iron);
        if (matByName.mat_viking_brass) matByName.mat_viking_brass.color.set(p.brass);
        if (matByName.mat_viking_rope) matByName.mat_viking_rope.color.set(p.rope);
        if (matByName.mat_viking_flame) {
            matByName.mat_viking_flame.color.set(f);
            setDayEmissive(matByName.mat_viking_flame, f, 0.38);
            setNightEmissive(matByName.mat_viking_flame, f, 1.65);
        }
    });

    // 1. Seamless 2.000m Nordic Stone Plinth Curb (flat X mating faces at x = ±1.000m)
    const plinthGeo = makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.018, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    const plinth = markNamedPart(makeMesh('fence_stone_plinth', plinthGeo, matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    // Subtle fieldstone relief blocks inboard of x = ±0.88m for anti-tiling richness
    const stoneReliefData = [
        [-0.58, 0.11, 0.184, 0.30, 0.14],
        [0.14, 0.12, 0.184, 0.36, 0.15],
        [0.60, 0.10, 0.184, 0.28, 0.13],
        [-0.36, 0.11, -0.184, 0.34, 0.14],
        [0.42, 0.12, -0.184, 0.32, 0.14]
    ];
    for (let i = 0; i < stoneReliefData.length; i++) {
        const [sx, sy, sz, sw, sh] = stoneReliefData[i];
        const sGeo = makeRoundedBox(sw, sh, 0.028, 0.010, 1, 2.3);
        const stone = makeMesh(`plinth_ashlar_${i + 1}`, sGeo, matStone);
        stone.position.set(sx, sy, sz);
        animGroup.add(stone);
        sGeo.dispose();
    }

    // 2. Seamless 2.000m Horizontal Cross-Beams (back face, flat X mating faces at x = ±1.000m)
    const beamGeo = makeRoundedBox(L.wallW, L.beamH, L.beamD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const lowerBeam = markNamedPart(makeMesh('fence_beam_lower', beamGeo, matWoodDark));
    lowerBeam.position.set(0, L.lowerBeamY, L.beamZ);
    const upperBeam = markNamedPart(makeMesh('fence_beam_upper', beamGeo, matWoodDark));
    upperBeam.position.set(0, L.upperBeamY, L.beamZ);
    animGroup.add(lowerBeam, upperBeam);
    beamGeo.dispose();

    // 3. Sturdy Carved Timber End Posts (strictly inside |x| <= 0.998m)
    const postH = L.wallHeight - 0.08;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.022, 2, smooth));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.075, L.postD + 0.028, 0.014, 1, 2.5));
    const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036, 0.052, L.postD + 0.036, 0.010, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.014, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;

        const post = markNamedPart(makeMesh(`fence_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, 0.08 + postH * 0.5, 0);
        animGroup.add(post);

        // Stepped base collar embedded into plinth
        const baseCollar = makeMesh(`post_base_collar_${tag}`, collarGeo, matIron);
        baseCollar.position.set(px, L.plinthH + 0.02, 0);
        animGroup.add(baseCollar);

        // Forged iron strap bands around upper & lower beam joints
        for (const [bi, by] of [[1, L.lowerBeamY], [2, L.upperBeamY]]) {
            const band = makeMesh(`post_iron_band_${tag}_${bi}`, ironBandGeo, matIron);
            band.position.set(px, by, 0);
            animGroup.add(band);

            // Front & back brass rivets on iron bands
            for (const rz of [L.postD * 0.5 + 0.016, -(L.postD * 0.5 + 0.016)]) {
                const riv = makeMesh(`post_rivet_${tag}_${bi}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass, false);
                riv.position.set(px, by, rz);
                animGroup.add(riv);
            }
        }

        // Hemp rope lashings wrapping upper beam junction
        const ropeRingGeo = new THREE.TorusGeometry(0.132, 0.018, 7, 16);
        for (let ri = 0; ri < 2; ri++) {
            const rope = makeMesh(`post_rope_${tag}_${ri + 1}`, ropeRingGeo, matRope);
            rope.position.set(px, L.upperBeamY + 0.055 + ri * 0.032, -0.02);
            rope.rotation.x = Math.PI * 0.5 + (ri === 0 ? 0.06 : -0.06);
            animGroup.add(rope);
        }
        ropeRingGeo.dispose();

        // Rear diagonal structural timber brace (adds back-3/4 authenticity)
        const brace = makeStrutBetween(
            `post_rear_brace_${tag}`,
            [px - sgn * 0.04, L.plinthH - 0.03, -0.14],
            [px - sgn * 0.34, L.upperBeamY, L.beamZ],
            [0.038, 0.034],
            matWoodDark,
            { embed: 0.022, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(brace);

        // Post Top Finials driven by topTrimStyle structure knob
        if (topTrimStyle === 'pointed_stakes') {
            const capGeo = makeLatheProfile([
                [0, 0], [0.122, 0], [0.125, 0.035], [0.095, 0.06], [0.055, 0.14], [0, 0.21]
            ], 8);
            const cap = makeMesh(`post_cap_${tag}`, makeFaceted(capGeo), matWoodDark);
            cap.position.set(px, L.wallHeight - 0.02, 0);
            animGroup.add(cap);
        } else if (topTrimStyle === 'iron_spikes') {
            const capGeo = makeLatheProfile([
                [0, 0], [0.126, 0], [0.126, 0.045], [0.075, 0.07], [0.032, 0.18], [0, 0.29]
            ], 8);
            const spike = makeMesh(`post_iron_spike_${tag}`, bakeConvexEdgeHighlight(makeFaceted(capGeo)), matIron);
            spike.position.set(px, L.wallHeight - 0.02, 0);
            animGroup.add(spike);
        } else {
            // rune_caps: stepped Nordic carved pyramid gable cap with brass finial stud
            const gablePts = [[-0.122, 0], [0.122, 0], [0.095, 0.11], [0, 0.19], [-0.095, 0.11]];
            const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, 0.244, 0.012, { axis: 'z', cornerRadius: 0.010 }));
            const gable = makeMesh(`post_rune_cap_${tag}`, gableGeo, matWoodDark);
            gable.position.set(px, L.wallHeight - 0.02, 0);
            animGroup.add(gable);
            gableGeo.dispose();

            const finial = makeMesh(`post_brass_finial_${tag}`, rivetGeo, matBrass);
            finial.scale.set(2.1, 2.6, 2.1);
            finial.position.set(px, L.wallHeight + 0.185, 0);
            animGroup.add(finial);
        }
    }
    postGeo.dispose();
    collarGeo.dispose();
    ironBandGeo.dispose();

    // 4. Vertical Hand-Hewn Palisade Stakes (7 timber logs with subtle organic jitter)
    const spanX = 1.32;
    const stepX = spanX / (L.stakeCount - 1);
    for (let i = 0; i < L.stakeCount; i++) {
        const sx = -spanX * 0.5 + i * stepX;
        const heightJitter = (rand() - 0.5) * 0.09;
        const tiltZ = (rand() - 0.5) * 0.032;
        const tiltX = (rand() - 0.5) * 0.024;
        const stakeTotalH = (L.wallHeight - 0.18) + heightJitter;
        const rTop = L.rStake * (0.94 + rand() * 0.08);
        const rBot = L.rStake * (1.02 + rand() * 0.06);

        const stakeProfile = topTrimStyle === 'rune_caps'
            ? [
                [0, 0], [rBot, 0], [rBot * 0.98, stakeTotalH * 0.52],
                [rTop, stakeTotalH * 0.88], [rTop * 0.72, stakeTotalH * 0.96], [0, stakeTotalH]
            ]
            : [
                [0, 0], [rBot, 0], [rBot * 0.96, stakeTotalH * 0.55],
                [rTop, stakeTotalH * 0.80], [rTop * 0.45, stakeTotalH * 0.92], [0, stakeTotalH]
            ];

        const stakeGeo = makeLatheProfile(stakeProfile, 10);
        const stake = makeMesh(`palisade_stake_${i + 1}`, stakeGeo, matWood);
        stake.position.set(sx, 0.10, (rand() - 0.5) * 0.012);
        stake.rotation.set(tiltX, rand() * Math.PI * 0.5, tiltZ);
        animGroup.add(stake);
        stakeGeo.dispose();

        // Forged iron nails fastening each stake to the rear cross-beams
        for (const [bi, by] of [[1, L.lowerBeamY], [2, L.upperBeamY]]) {
            const bolt = makeMesh(`stake_bolt_${i + 1}_${bi}`, rivetGeo, matIron, false);
            bolt.position.set(sx, by, L.beamZ - L.beamD * 0.5 - 0.004);
            animGroup.add(bolt);
        }

        // Extra forged iron spearhead tips when topTrimStyle === 'iron_spikes'
        if (topTrimStyle === 'iron_spikes') {
            const tipGeo = makeLatheProfile([
                [0, 0], [0.038, 0], [0.042, 0.025], [0.024, 0.09], [0, 0.175]
            ], 6);
            const tip = makeMesh(`stake_iron_tip_${i + 1}`, makeFaceted(tipGeo), matIron);
            tip.position.set(sx, 0.10 + stakeTotalH - 0.03, 0);
            animGroup.add(tip);
        }
    }

    // Extra Carved Nordic Rune Lintel Bar when topTrimStyle === 'rune_caps'
    if (topTrimStyle === 'rune_caps') {
        const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.52, 0.11, 0.12, 0.014, 1, 2.5));
        const lintel = markNamedPart(makeMesh('fence_rune_lintel', lintelGeo, matWoodDark));
        lintel.position.set(0, L.wallHeight - 0.12, 0.03);
        animGroup.add(lintel);
        lintelGeo.dispose();

        for (let b = -2; b <= 2; b++) {
            const stud = makeMesh(`lintel_brass_stud_${b + 3}`, rivetGeo, matBrass, false);
            stud.position.set(b * 0.28, L.wallHeight - 0.12, 0.092);
            animGroup.add(stud);
        }
    }

    // 5. Mounted Viking Round War Shield (Structure Knob: hasWarShield)
    if (hasWarShield) {
        const shieldPts = [];
        const segs = 18;
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            shieldPts.push([Math.cos(a) * L.rShield, Math.sin(a) * L.rShield]);
        }
        const shieldGeo = makeBeveledExtrude(shieldPts, 0.042, 0.007, { axis: 'z', cornerRadius: 0.004 });
        const shieldDisc = markNamedPart(makeMesh('viking_war_shield', shieldGeo, matWood));
        shieldDisc.position.set(0, L.shieldY, L.shieldZ);
        animGroup.add(shieldDisc);
        shieldGeo.dispose();

        // Mount circular 512px Norse emblem decal flush onto unobstructed +Z shield face
        const decalDiameter = L.rShield * 1.82;
        mountSurfaceDecal('shield_norse_emblem', shieldDisc, matShieldDecal, [decalDiameter, decalDiameter], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Forged iron outer rim ring & perimeter rivets (outside decal radius)
        const rimGeo = new THREE.TorusGeometry(L.rShield, 0.022, 8, 24);
        const shieldRim = makeMesh('shield_iron_rim', rimGeo, matIron);
        shieldRim.position.set(0, L.shieldY, L.shieldZ + 0.004);
        animGroup.add(shieldRim);
        rimGeo.dispose();

        for (let s = 0; s < 8; s++) {
            const ang = (s / 8) * Math.PI * 2 + Math.PI / 8;
            const stud = makeMesh(`shield_rim_stud_${s + 1}`, rivetGeo, matBrass, false);
            stud.position.set(
                Math.cos(ang) * (L.rShield - 0.006),
                L.shieldY + Math.sin(ang) * (L.rShield - 0.006),
                L.shieldZ + 0.024
            );
            animGroup.add(stud);
        }

        // Iron mounting strap anchoring shield cleanly to central stakes
        const mountBar = makeMesh('shield_mount_strap', makeRoundedBox(0.32, 0.055, 0.048, 0.008, 1, 2.5), matIron);
        mountBar.position.set(0, L.shieldY, L.shieldZ - 0.036);
        animGroup.add(mountBar);
    }

    // 6. Asymmetric Hanging Forged-Iron Watch Lantern (Structure Knob: hasLantern)
    if (hasLantern) {
        const lx = L.lanternX;
        const ly = L.lanternY;
        const lz = L.lanternZ;

        // Curved wrought-iron wall bracket embedded into left post
        const bracketPts = [
            [lx, ly + 0.14, 0.06],
            [lx, ly + 0.16, 0.15],
            [lx, ly + 0.15, lz],
            [lx, ly + 0.11, lz + 0.01]
        ];
        const bracketGeo = makeTaperedTube(bracketPts, [0.018, 0.016, 0.014, 0.011], 14, 8);
        const bracket = markNamedPart(makeMesh('lantern_iron_bracket', bracketGeo, matIron));
        animGroup.add(bracket);
        bracketGeo.dispose();

        const braceBar = makeStrutBetween(
            'lantern_bracket_brace',
            [lx, ly - 0.02, 0.08],
            [lx, ly + 0.15, lz - 0.04],
            [0.011, 0.010],
            matIron,
            { embed: 0.018, radialSeg: 6, parent: animGroup }
        );
        markNamedPart(braceBar);

        // Lantern sloped roof cap
        const roofGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 1.05, 0.025], [0.028, 0.088], [0, 0.105]
        ], 6);
        const roof = makeMesh('lantern_roof_cap', makeFaceted(roofGeo), matIron);
        roof.position.set(lx, ly + 0.015, lz);
        animGroup.add(roof);

        // Lantern base pan
        const panGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 1.06, 0.028], [0, 0.032]
        ], 6);
        const pan = makeMesh('lantern_base_pan', makeFaceted(panGeo), matIron);
        pan.position.set(lx, ly - 0.165, lz);
        animGroup.add(pan);

        // 4 wrought-iron corner cage bars connecting roof cap to base pan
        for (let c = 0; c < 4; c++) {
            const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const cx = lx + Math.cos(ang) * (L.rLantern * 0.88);
            const cz = lz + Math.sin(ang) * (L.rLantern * 0.88);
            makeStrutBetween(
                `lantern_cage_bar_${c + 1}`,
                [cx, ly - 0.145, cz],
                [cx, ly + 0.025, cz],
                [0.008, 0.008],
                matIron,
                { embed: 0.010, radialSeg: 6, parent: animGroup }
            );
        }

        // Translucent amber lantern glass chamber (FrontSide, depthWrite: false)
        const glassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.70, 0], [L.rLantern * 0.76, 0.145], [0, 0.145]
        ], 10);
        const glass = makeMesh('lantern_glass_pane', glassGeo, matGlass, false);
        glass.position.set(lx, ly - 0.138, lz);
        animGroup.add(glass);
        glassGeo.dispose();

        // Controlled emissive flame core inside glass
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));
        const flame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
        flame.scale.set(0.85, 1.45, 0.85);
        flame.position.set(lx, ly - 0.072, lz);
        animGroup.add(flame);
    }

    rivetGeo.dispose();

    // 7. Standard 2.000m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_viking_fence', type: 'box', parentNode: animGroup, layer: 'architecture' });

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