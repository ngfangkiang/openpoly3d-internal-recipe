// Asset: modular_snow_fort_gate | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked snow fort archway with double-leaf articulated timber gates, snow-block relief, and winter lanterns.

export const meta = {
    id: 'modular_snow_fort_gate',
    name: 'Modular Snow Fort Gate',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'winter_fortification'],
    sceneTags: ['snow', 'fort', 'gate', 'modular', 'winter', 'arch', 'timber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_fort', options: ['frost_fort', 'glacial_ice', 'pine_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'snow_merlons', options: ['snow_merlons', 'timber_palisade', 'ice_spires'] },
        hasLanternsAndBanner: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Frost Fort Gate',
            values: { colorway: 'frost_fort', accentColor: '', wallHeight: 2.8, topTrimStyle: 'snow_merlons', hasLanternsAndBanner: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Snow Gate',
            values: { colorway: 'frost_fort', accentColor: '', wallHeight: 2.4, topTrimStyle: 'snow_merlons', hasLanternsAndBanner: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Pine Palisade Open',
            values: { colorway: 'pine_outpost', accentColor: '', wallHeight: 3.2, topTrimStyle: 'timber_palisade', hasLanternsAndBanner: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Glacial Lantern Night',
            values: { colorway: 'glacial_ice', accentColor: '#FF9E2C', wallHeight: 2.8, topTrimStyle: 'ice_spires', hasLanternsAndBanner: true, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Timber Outpost Ajar',
            values: { colorway: 'pine_outpost', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'timber_palisade', hasLanternsAndBanner: false, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['modular_snow_fort_wall', 'modular_snow_fort_tower', 'snowball_catapult_prop', 'frozen_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_fort', 'glacial_ice', 'pine_outpost'], 'frost_fort');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.2, 2.8);
    const topTrimStyle = pick(options.topTrimStyle, ['snow_merlons', 'timber_palisade', 'ice_spires'], 'snow_merlons');
    const hasLanternsAndBanner = options.hasLanternsAndBanner !== undefined ? Boolean(options.hasLanternsAndBanner) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternsAndBanner, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frost_fort: { snow: '#EEF5FB', snowTrim: '#D3E5F5', wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', ice: '#8FD3F4', cloth: '#C93B4B', glow: '#FF9E2C' },
        glacial_ice: { snow: '#E4F1FA', snowTrim: '#B9D8F0', wood: '#7D6048', woodDark: '#543F2E', iron: '#323B48', brass: '#C7B07B', ice: '#74CCF4', cloth: '#2F6FD6', glow: '#00E5FF' },
        pine_outpost: { snow: '#F2F6FA', snowTrim: '#DCE6EE', wood: '#8F5B32', woodDark: '#5E3A1E', iron: '#383E46', brass: '#D9A648', ice: '#9CD8F2', cloth: '#3B8C5A', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_fort;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.42,
        dadoH: 0.36,
        corniceH: 0.16,
        trimTopH: 0.28,
        doorW: 1.12,
        doorH: Math.min(1.86, wallHeight - 0.56),
        sidePierW: 0.44,
        leafW: 0.50,
        leafThick: 0.064,
        smooth: roleProfile.smoothness || 2.45
    });

    const parapetY = L.wallH - L.trimTopH;
    const bodyTopY = parapetY - L.corniceH;

    const matSnow = makeMat('mat_snow_primary', 'stone_mineral', {
        color: pal.snow, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: 'none', aoYRange: [0, L.wallH]
    });
    const matSnowTrim = makeMat('mat_snow_trim', 'stone_mineral', {
        color: pal.snowTrim, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', weathering: 'none', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_fort_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_fort_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_fort_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_fort_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matIce = makeMat('mat_glacial_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.82, depthWrite: false
    });
    const matCloth = makeMat('mat_fort_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_snow_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.05;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();
        ctx.strokeStyle = '#F4FAFF';
        ctx.lineWidth = w * 0.045;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            const x1 = cx + Math.cos(ang) * rOuter * 0.68;
            const y1 = cy + Math.sin(ang) * rOuter * 0.68;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(x1, y1);
            ctx.stroke();
            const bx = cx + Math.cos(ang) * rOuter * 0.44;
            const by = cy + Math.sin(ang) * rOuter * 0.44;
            for (const s of [-1, 1]) {
                const ba = ang + s * 0.65;
                ctx.beginPath();
                ctx.moveTo(bx, by);
                ctx.lineTo(bx + Math.cos(ba) * rOuter * 0.22, by + Math.sin(ba) * rOuter * 0.22);
                ctx.stroke();
            }
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_fort;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_primary) matByName.mat_snow_primary.color.set(p.snow);
        if (matByName.mat_snow_trim) matByName.mat_snow_trim.color.set(p.snowTrim);
        if (matByName.mat_fort_wood) matByName.mat_fort_wood.color.set(p.wood);
        if (matByName.mat_fort_wood_dark) matByName.mat_fort_wood_dark.color.set(p.woodDark);
        if (matByName.mat_fort_iron) matByName.mat_fort_iron.color.set(p.iron);
        if (matByName.mat_fort_brass) matByName.mat_fort_brass.color.set(p.brass);
        if (matByName.mat_glacial_ice) matByName.mat_glacial_ice.color.set(p.ice);
        if (matByName.mat_fort_cloth) matByName.mat_fort_cloth.color.set(p.cloth);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.30);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // Primary Snow Fort Piers (flat X mating faces locked to x = +-1.000m)
    const pierGeo = makeRoundedBox(L.sidePierW, bodyTopY, L.wallD, 0.022, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.012, L.dadoH, L.wallD + 0.06, 0.028, 2, L.smooth);
    const jambGeo = makeRoundedBox(0.085, L.doorH + 0.04, L.wallD + 0.036, 0.014, 2, 2.5);
    const pierMeshes = [];

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`snow_pier_${tag}`, pierGeo, matSnow));
        pier.position.set(pierX, bodyTopY * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`snow_dado_${tag}`, dadoGeo, matSnowTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const jamb = markNamedPart(makeMesh(`gate_jamb_${tag}`, jambGeo, matWood));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.025), (L.doorH + 0.04) * 0.5, 0);
        animGroup.add(jamb);

        // Rear timber buttress struts for back_34 depth and structural realism
        makeStrutBetween(
            `rear_buttress_${tag}`,
            [pierX, 0.04, -L.wallD * 0.5 - 0.16],
            [pierX, bodyTopY * 0.62, -L.wallD * 0.5 + 0.02],
            [0.042, 0.036],
            matWoodDark,
            { embedA: 0.02, embedB: 0.03, radialSeg: 8, parent: animGroup }
        );
        const footBlock = makeMesh(`rear_buttress_foot_${tag}`, makeRoundedBox(0.14, 0.08, 0.14, 0.016, 1, 2.4), matSnowTrim);
        footBlock.position.set(pierX, 0.04, -L.wallD * 0.5 - 0.16);
        animGroup.add(footBlock);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();

    // Overhead Snow Header & Timber Lintel Beam
    const headerH = bodyTopY - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'snow_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.020, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matSnow
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = markNamedPart(makeMesh(
        'gate_lintel_beam',
        makeRoundedBox(L.doorW + 0.18, 0.11, L.wallD + 0.056, 0.016, 2, 2.5),
        matWood
    ));
    lintelBeam.position.set(0, L.doorH + 0.045, 0);
    animGroup.add(lintelBeam);

    const thresholdSill = makeMesh(
        'gate_threshold_sill',
        makeRoundedBox(L.doorW + 0.04, 0.036, L.wallD - 0.04, 0.010, 1, 2.5),
        matWoodDark
    );
    thresholdSill.position.set(0, 0.018, 0);
    animGroup.add(thresholdSill);

    // Top Snow Cornice Ledge (locked 2.000m width, flat X mating edges)
    const cornice = markNamedPart(makeMesh(
        'snow_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.026, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matSnowTrim
    ));
    cornice.position.set(0, parapetY - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Sculpted Ice-Snow Keystone Arch Accent
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.13], [0.14, 0.13], [0.095, -0.11], [-0.095, -0.11]],
        L.wallD + 0.10,
        0.016,
        { axis: 'z', cornerRadius: 0.018 }
    ));
    const keystone = markNamedPart(makeMesh('snow_arch_keystone', keystoneGeo, matSnowTrim));
    keystone.position.set(0, L.doorH + 0.12, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Staggered Snow-Block Relief Bricks (front & back anti-tiling detail, strictly inboard of |x| <= 0.88)
    const brickSpecs = [
        [-0.77, 0.72, L.wallD * 0.5 + 0.012],
        [0.76, 1.18, L.wallD * 0.5 + 0.012],
        [-0.76, 1.62, L.wallD * 0.5 + 0.012],
        [0.77, 0.68, -L.wallD * 0.5 - 0.012],
        [-0.76, 1.24, -L.wallD * 0.5 - 0.012],
        [0.0, L.doorH + headerH * 0.68, -L.wallD * 0.5 - 0.012]
    ];
    const brickGeo = makeRoundedBox(0.24, 0.14, 0.032, 0.014, 1, 2.3);
    for (let i = 0; i < brickSpecs.length; i++) {
        const brick = makeMesh(`snow_brick_${i + 1}`, brickGeo, matSnowTrim);
        brick.position.set(brickSpecs[i][0], brickSpecs[i][1], brickSpecs[i][2]);
        brick.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(brick);
    }
    brickGeo.dispose();

    // Structure Knob 1: Top Parapet Trim (snow_merlons | timber_palisade | ice_spires) — strictly inset |x| <= 0.94
    if (topTrimStyle === 'snow_merlons') {
        const merlonXs = [-0.74, 0.0, 0.74];
        const merlonGeo = makeRoundedBox(0.40, L.trimTopH + 0.02, L.wallD + 0.02, 0.036, 2, 2.3);
        const capGeo = makeRoundedBox(0.42, 0.075, L.wallD + 0.04, 0.026, 2, 2.2);
        for (let i = 0; i < merlonXs.length; i++) {
            const m = makeMesh(`snow_merlon_${i + 1}`, merlonGeo, matSnow);
            m.position.set(merlonXs[i], parapetY + L.trimTopH * 0.5 - 0.01, 0);
            const cap = makeMesh(`snow_merlon_cap_${i + 1}`, capGeo, matSnowTrim);
            cap.position.set(merlonXs[i], parapetY + L.trimTopH - 0.025, 0);
            animGroup.add(m, cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();
    } else if (topTrimStyle === 'timber_palisade') {
        const rStake = 0.052;
        const stakeGeo = makeLatheProfile([
            [0, 0],
            [rStake, 0],
            [rStake, L.trimTopH * 0.68],
            [rStake * 0.35, L.trimTopH * 0.92],
            [0, L.trimTopH + 0.02]
        ], 10);
        const stakeCount = 11;
        for (let i = 0; i < stakeCount; i++) {
            const t = i / (stakeCount - 1);
            const sx = -0.88 + t * 1.76;
            const stake = makeMesh(`palisade_stake_${i + 1}`, stakeGeo, i % 2 === 0 ? matWood : matWoodDark);
            stake.position.set(sx, parapetY - 0.02, (i % 2 === 0 ? 0.03 : -0.02));
            stake.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(stake);
        }
        const tieRail = makeMesh('palisade_tie_rail', makeRoundedBox(1.84, 0.055, 0.075, 0.012, 1, 2.5), matWoodDark);
        tieRail.position.set(0, parapetY + L.trimTopH * 0.36, 0.055);
        animGroup.add(tieRail);
        stakeGeo.dispose();
    } else {
        const spireXs = [-0.78, -0.38, 0.0, 0.38, 0.78];
        for (let i = 0; i < spireXs.length; i++) {
            const hFactor = i === 2 ? 1.08 : (i % 2 === 0 ? 0.92 : 0.76);
            const rSpire = i === 2 ? 0.088 : 0.068;
            const spireGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [rSpire, 0],
                [rSpire * 0.78, L.trimTopH * hFactor * 0.52],
                [0, L.trimTopH * hFactor]
            ], 6));
            const spire = makeMesh(`ice_spire_${i + 1}`, spireGeo, matIce);
            spire.position.set(spireXs[i], parapetY - 0.02, 0);
            spire.rotation.y = i * 0.55;
            animGroup.add(spire);
            spireGeo.dispose();
        }
    }

    // Hanging Glacial Icicles tucked cleanly under the front cornice
    const icicleXs = [-0.82, -0.54, 0.54, 0.82];
    for (let i = 0; i < icicleXs.length; i++) {
        const icicleLen = 0.14 + (i % 2) * 0.05;
        const icicleGeo = makeFaceted(makeLatheProfile([
            [0, -icicleLen],
            [0.024, -icicleLen * 0.32],
            [0.034, 0.015],
            [0, 0.015]
        ], 6));
        const icicle = makeMesh(`cornice_icicle_${i + 1}`, icicleGeo, matIce);
        icicle.position.set(icicleXs[i], parapetY - L.corniceH, L.wallD * 0.5 + 0.018);
        animGroup.add(icicle);
        icicleGeo.dispose();
    }

    // Back-Side Snowball Reserve Stack (cozy back_34 & top_down storytelling)
    const rBall = 0.068;
    const snowballGeo = makeSmoothBlob(rBall, { wSeg: 10, hSeg: 8, amp: 0.005, freq: 3.0, seed: 17 });
    const stackOriginX = -0.62;
    const stackOriginZ = -L.wallD * 0.5 - 0.12;
    const ballOffsets = [
        [-0.065, rBall - 0.008, 0.04],
        [0.065, rBall - 0.008, 0.04],
        [0.0, rBall - 0.008, -0.065],
        [0.0, rBall * 2.42, 0.005]
    ];
    for (let i = 0; i < ballOffsets.length; i++) {
        const sb = makeMesh(`snowball_ammo_${i + 1}`, snowballGeo, matSnow);
        sb.position.set(stackOriginX + ballOffsets[i][0], ballOffsets[i][1], stackOriginZ + ballOffsets[i][2]);
        animGroup.add(sb);
    }
    snowballGeo.dispose();

    // Articulated Double-Leaf Timber Fort Gates (door_l_pivot & door_r_pivot, zeroed rest pose)
    const doorHingeZ = L.wallD * 0.5 - 0.065;
    const leafH = L.doorH - 0.07;
    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.035, 0, doorHingeZ], {
        role: 'door_hinge_l', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.doorW * 0.5 - 0.035, 0, doorHingeZ], {
        role: 'door_hinge_r', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.48, 0] });

    const leafGeo = makeRoundedBox(L.leafW, leafH, L.leafThick, 0.012, 2, 2.4);
    const railGeo = makeRoundedBox(L.leafW - 0.03, 0.09, L.leafThick + 0.022, 0.010, 1, 2.5);
    const snowCapGeo = makeRoundedBox(L.leafW - 0.02, 0.065, L.leafThick + 0.026, 0.022, 2, 2.2);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.78, 0.064, L.leafThick + 0.032, 0.008, 1, 2.8));
    const rRivet = 0.014;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    const rRing = 0.052;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.012, 6, 12);

    const leaves = [
        { tag: 'l', dir: 1, host: doorLOff },
        { tag: 'r', dir: -1, host: doorROff }
    ];
    for (const lf of leaves) {
        const cx = lf.dir * (L.leafW * 0.5);
        const panel = markNamedPart(makeMesh(`gate_leaf_${lf.tag}`, leafGeo, matWood));
        panel.position.set(cx, 0.045 + leafH * 0.5, 0);
        lf.host.add(panel);

        const cap = makeMesh(`gate_leaf_snowcap_${lf.tag}`, snowCapGeo, matSnow);
        cap.position.set(cx, 0.045 + leafH + 0.015, 0);
        lf.host.add(cap);

        for (const [ri, ry] of [[1, 0.34], [2, leafH - 0.24]]) {
            const rail = makeMesh(`gate_rail_${lf.tag}_${ri}`, railGeo, matWoodDark);
            rail.position.set(cx, ry, 0);
            lf.host.add(rail);

            const strap = makeMesh(`gate_strap_${lf.tag}_${ri}`, strapGeo, matIron);
            strap.position.set(lf.dir * (L.leafW * 0.42), ry, 0);
            lf.host.add(strap);

            for (const rxFrac of [0.16, 0.68]) {
                const riv = makeMesh(`gate_rivet_${lf.tag}_${ri}_${rxFrac > 0.5 ? 'b' : 'a'}`, rivetGeo, matBrass);
                riv.position.set(lf.dir * (L.leafW * rxFrac), ry, L.leafThick * 0.5 + 0.018);
                lf.host.add(riv);
            }
        }

        // Diagonal timber cross-brace on back face of each gate leaf
        makeStrutBetween(
            `gate_back_brace_${lf.tag}`,
            [lf.dir * 0.08, 0.36, -L.leafThick * 0.5 - 0.014],
            [lf.dir * (L.leafW - 0.08), leafH - 0.26, -L.leafThick * 0.5 - 0.014],
            0.024,
            matWoodDark,
            { embed: 0.01, radialSeg: 6, parent: lf.host }
        );

        const handleBase = makeMesh(`gate_handle_plate_${lf.tag}`, makeRoundedBox(0.06, 0.08, 0.024, 0.008, 1, 2.5), matIron);
        handleBase.position.set(lf.dir * (L.leafW - 0.11), 0.96, L.leafThick * 0.5 + 0.008);
        const handleRing = makeMesh(`gate_handle_ring_${lf.tag}`, ringGeo, matBrass);
        handleRing.position.set(lf.dir * (L.leafW - 0.11), 0.92, L.leafThick * 0.5 + 0.024);
        lf.host.add(handleBase, handleRing);
    }
    leafGeo.dispose();
    railGeo.dispose();
    snowCapGeo.dispose();
    strapGeo.dispose();
    rivetGeo.dispose();
    ringGeo.dispose();

    // Structure Knob 2: Lantern Sconces + Winter Fort Crest Medallion
    if (hasLanternsAndBanner) {
        const crestPlate = markNamedPart(makeMesh(
            'fort_crest_medallion',
            makeLatheProfile([[0, 0], [0.145, 0], [0.145, 0.024], [0.125, 0.036], [0, 0.036]], 18),
            matBrass
        ));
        crestPlate.rotation.x = Math.PI * 0.5;
        crestPlate.position.set(0, L.doorH + 0.12, L.wallD * 0.5 + 0.042);
        animGroup.add(crestPlate);

        mountSurfaceDecal('fort_crest_snowflake', crestPlate, crestDecalMat, [0.22, 0.22], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005, conformToSurface: false
        });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.76;
            const ly = Math.min(1.66, bodyTopY - 0.34);
            const lz = L.wallD * 0.5 + 0.11;

            const bracket = makeMesh(`lantern_bracket_${tag}`, makeRoundedBox(0.055, 0.18, 0.045, 0.010, 1, 2.5), matIron);
            bracket.position.set(lx, ly + 0.06, L.wallD * 0.5 + 0.015);
            const arm = makeMesh(`lantern_arm_${tag}`, makeRoundedBox(0.038, 0.038, 0.14, 0.008, 1, 2.5), matIron);
            arm.position.set(lx, ly + 0.12, L.wallD * 0.5 + 0.075);
            const cap = makeMesh(`lantern_cap_${tag}`, makeFaceted(makeLatheProfile([[0, 0], [0.072, 0], [0.025, 0.06], [0, 0.065]], 6)), matIron);
            cap.position.set(lx, ly + 0.045, lz);
            const base = makeMesh(`lantern_base_${tag}`, makeRoundedBox(0.105, 0.028, 0.105, 0.008, 1, 2.5), matIron);
            base.position.set(lx, ly - 0.095, lz);
            const core = makeMesh(`lantern_core_${tag}`, makeFaceted(new THREE.OctahedronGeometry(0.058, 0)), matGlow, false);
            core.position.set(lx, ly - 0.025, lz);
            animGroup.add(bracket, arm, cap, base, core);
        }

        // Small pennant flags flanking the crest on top of the front cornice
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pole = makeMesh(`banner_pole_${tag}`, makeRoundedBox(0.022, 0.24, 0.022, 0.006, 1, 2.5), matWoodDark);
            pole.position.set(sgn * 0.42, parapetY + 0.10, L.wallD * 0.5 + 0.02);
            const flagGeo = makeBeveledExtrude([[0, 0.06], [0.16, 0.02], [0, -0.05]], 0.014, 0.004, { axis: 'z', cornerRadius: 0.004 });
            const flag = makeMesh(`banner_pennant_${tag}`, flagGeo, matCloth);
            flag.position.set(sgn * 0.42 + (sgn > 0 ? 0.01 : -0.01), parapetY + 0.15, L.wallD * 0.5 + 0.02);
            if (sgn < 0) flag.rotation.y = Math.PI;
            animGroup.add(pole, flag);
            flagGeo.dispose();
        }
    }

    // Standard Modular 2m Snap Sockets + Front Wall Mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.12, L.wallD * 0.5 + 0.075], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical Colliders (passable archway + dynamic gate leaf colliders)
    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], { name: 'col_header_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLOff, { name: 'col_gate_leaf_l', type: 'box', parentNode: doorLOff, layer: 'architecture' });
    addAutoCollider(doorROff, { name: 'col_gate_leaf_r', type: 'box', parentNode: doorROff, layer: 'architecture' });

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