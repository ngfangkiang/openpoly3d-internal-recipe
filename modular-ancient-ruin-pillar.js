// Asset: modular_ancient_ruin_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'modular_ancient_ruin_pillar',
    name: 'Modular Ancient Ruin Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_colonnade', 'ancient_ruin_cover'],
    sceneTags: ['dungeon', 'ruin', 'pillar', 'column', 'modular', 'ancient', 'temple'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_limestone', options: ['weathered_limestone', 'mossy_temple', 'obsidian_crypt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        ruinState: { type: 'select', group: 'structure', default: 'weathered', options: ['intact', 'weathered', 'shattered'] },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Weathered Ruin Pillar', values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.0, ruinState: 'weathered', hasBrazier: true, nightMode: false } },
        compact_min: { label: 'Low Shattered Column', values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 2.6, ruinState: 'shattered', hasBrazier: false, nightMode: false } },
        grand_max: { label: 'Grand Temple Colonnade', values: { colorway: 'weathered_limestone', accentColor: '', wallHeight: 3.6, ruinState: 'intact', hasBrazier: true, nightMode: false } },
        night_or_state: { label: 'Lit Obsidian Sanctum', values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', wallHeight: 3.0, ruinState: 'intact', hasBrazier: true, nightMode: true } },
        alt_silhouette: { label: 'Overgrown Broken Pillar', values: { colorway: 'mossy_temple', accentColor: '#FF9E2C', wallHeight: 3.2, ruinState: 'shattered', hasBrazier: true, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'modular_ruin_low_wall', 'ancient_brazier_pedestal', 'crumbled_temple_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSmoothBlob, makeGroundFoliageClump,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_limestone', 'mossy_temple', 'obsidian_crypt'], 'weathered_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const ruinState = pick(options.ruinState, ['intact', 'weathered', 'shattered'], 'weathered');
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ruinState, hasBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_limestone: { stone: '#B9AE99', trim: '#8B7F6B', deep: '#645B4D', bronze: '#9E7843', moss: '#4C7A42', vine: '#5E4B32', glow: '#FF9E2C' },
        mossy_temple: { stone: '#8A9386', trim: '#606B5E', deep: '#454E45', bronze: '#7E8758', moss: '#3E8248', vine: '#4A3D28', glow: '#3FB950' },
        obsidian_crypt: { stone: '#58606E', trim: '#3D4450', deep: '#2B303A', bronze: '#C49A48', moss: '#365852', vine: '#3A3430', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isIntact = ruinState === 'intact';
    const isShattered = ruinState === 'shattered';
    const architraveH = 0.36;
    const baseH = 0.22;
    const plinthLowerH = 0.18;
    const plinthUpperH = 0.14;
    const atticH = 0.16;
    const shaftBaseY = baseH + plinthLowerH + plinthUpperH + atticH;
    const capH = 0.26;
    const fullShaftH = wallHeight - architraveH - capH - shaftBaseY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        baseH,
        baseD: 0.78,
        plinthLowerW: 0.98,
        plinthLowerH,
        plinthLowerD: 0.72,
        plinthUpperW: 0.84,
        plinthUpperH,
        plinthUpperD: 0.64,
        atticH,
        shaftBaseY,
        shaftH: isShattered ? fullShaftH * 0.68 : fullShaftH,
        rShaftBase: 0.31,
        rShaftTop: 0.265,
        capH,
        architraveH,
        architraveD: 0.66,
        rBrazier: 0.145,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matDeep = makeMat('mat_ruin_deep', 'stone_mineral', {
        color: pal.deep, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBronze = makeMat('mat_ruin_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matMoss = makeMat('mat_ruin_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.78, metalness: 0.02, microKind: 'bark'
    });
    const matVine = makeMat('mat_ruin_vine', 'wood_natural', {
        color: pal.vine, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalRune = makeCanvasDecal('mat_ruin_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.deep, primaryColor: pal.stone, accentColor: glowHex, transparentBg: false
        });
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = Math.max(4, w * 0.03);
        ctx2d.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.88);
    }, {
        width: 256, height: 256, roughness: 0.72, metalness: 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_deep) matByName.mat_ruin_deep.color.set(p.deep);
        if (matByName.mat_ruin_bronze) matByName.mat_ruin_bronze.color.set(p.bronze);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.35);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.55);
        }
        if (matByName.mat_ruin_rune_decal) {
            setDayEmissive(matByName.mat_ruin_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_ruin_rune_decal, g, 0.85);
        }
    });

    // 1. Seamless 2.000m Stylobate Foundation & Molded Curb
    const stylobate = markNamedPart(makeMesh(
        'ruin_stylobate_base',
        makeRoundedBox(L.wallW, L.baseH, L.baseD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    stylobate.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(stylobate);

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.068, 0.044, 0.010, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const curb = makeMesh(`stylobate_curb_${sgn > 0 ? 'f' : 'b'}`, curbGeo, matDeep);
        curb.position.set(0, 0.042, sgn * (L.baseD * 0.5 + 0.014));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const slabStepGeo = makeRoundedBox(0.38, 0.036, L.baseD - 0.12, 0.008, 1, L.smoothness);
    for (const [idx, sx] of [-0.74, 0.74].entries()) {
        const paver = makeMesh(`stylobate_paver_${idx + 1}`, slabStepGeo, matStone);
        paver.position.set(sx, L.baseH + 0.010, (rand() - 0.5) * 0.03);
        paver.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(paver);
    }
    slabStepGeo.dispose();

    // 2. Stepped Square Plinth & Classical Attic Base
    const plinthLower = markNamedPart(makeMesh(
        'pillar_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.016, 2, L.smoothness)),
        matTrim
    ));
    plinthLower.position.set(0, L.baseH + L.plinthLowerH * 0.5 - 0.008, 0);
    animGroup.add(plinthLower);

    const plinthUpper = markNamedPart(makeMesh(
        'pillar_plinth_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.014, 2, L.smoothness)),
        matStone
    ));
    plinthUpper.position.set(0, L.baseH + L.plinthLowerH + L.plinthUpperH * 0.5 - 0.012, 0);
    animGroup.add(plinthUpper);

    for (const [tag, face] of [['f', '+z'], ['b', '-z']]) {
        mountSurfaceDecal(`plinth_rune_${tag}`, plinthLower, decalRune, [0.14, 0.14], {
            face, surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const atticPts = [
        [0, 0],
        [L.rShaftBase + 0.095, 0],
        [L.rShaftBase + 0.105, L.atticH * 0.22],
        [L.rShaftBase + 0.088, L.atticH * 0.42],
        [L.rShaftBase + 0.048, L.atticH * 0.58],
        [L.rShaftBase + 0.072, L.atticH * 0.78],
        [L.rShaftBase + 0.035, L.atticH * 0.94],
        [L.rShaftBase, L.atticH],
        [0, L.atticH]
    ];
    const atticBase = markNamedPart(makeMesh('pillar_attic_base', makeLatheProfile(atticPts, 20, null, 35), matTrim));
    atticBase.position.set(0, L.baseH + L.plinthLowerH + L.plinthUpperH - 0.016, 0);
    animGroup.add(atticBase);

    // 3. Multi-Drum Entasis Shaft, Fluted Ribs & Bronze Repair Bands
    const drumCount = isShattered ? 3 : 4;
    const drumH = L.shaftH / drumCount;
    const shaftMeshes = [];
    for (let i = 0; i < drumCount; i++) {
        const t0 = i / drumCount;
        const t1 = (i + 1) / drumCount;
        const r0 = L.rShaftBase + (L.rShaftTop - L.rShaftBase) * t0 + Math.sin(t0 * Math.PI) * 0.012;
        const r1 = L.rShaftBase + (L.rShaftTop - L.rShaftBase) * t1 + Math.sin(t1 * Math.PI) * 0.012;
        const drumPts = [
            [0, 0],
            [r0 - 0.014, 0],
            [r0, 0.016],
            [r1, drumH - 0.016],
            [r1 - 0.014, drumH],
            [0, drumH]
        ];
        const drumGeo = makeLatheProfile(drumPts, 18, null, 32);
        const drum = markNamedPart(makeMesh(`pillar_drum_${i + 1}`, drumGeo, i % 2 === 0 ? matStone : matTrim));
        const shiftX = ruinState === 'intact' ? 0 : (rand() - 0.5) * 0.016;
        const shiftZ = ruinState === 'intact' ? 0 : (rand() - 0.5) * 0.016;
        drum.position.set(shiftX, L.shaftBaseY + i * drumH - 0.012, shiftZ);
        if (ruinState !== 'intact') {
            drum.rotation.set((rand() - 0.5) * 0.025, rand() * 0.4, (rand() - 0.5) * 0.025);
        }
        animGroup.add(drum);
        shaftMeshes.push(drum);
    }

    const fluteCount = 8;
    const fluteH = L.shaftH - 0.06;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, fluteH, 0.052, 0.014, 1, 2.4));
    const rFluteMid = (L.rShaftBase + L.rShaftTop) * 0.5 - 0.008;
    for (let f = 0; f < fluteCount; f++) {
        const ang = (f / fluteCount) * Math.PI * 2 + Math.PI / 8;
        const flute = makeMesh(`pillar_flute_${f + 1}`, fluteGeo, f % 2 === 0 ? matStone : matTrim);
        flute.position.set(Math.sin(ang) * rFluteMid, L.shaftBaseY + L.shaftH * 0.5 - 0.01, Math.cos(ang) * rFluteMid);
        flute.rotation.y = ang;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const bandHeights = isShattered ? [0.28, 0.68] : [0.24, 0.72];
    for (let bi = 0; bi < bandHeights.length; bi++) {
        const frac = bandHeights[bi];
        const rBand = L.rShaftBase + (L.rShaftTop - L.rShaftBase) * frac + 0.028;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.020, 8, 22);
        bandGeo.rotateX(Math.PI * 0.5);
        const band = markNamedPart(makeMesh(`pillar_bronze_band_${bi + 1}`, bandGeo, matBronze));
        band.position.set(0, L.shaftBaseY + L.shaftH * frac, 0);
        animGroup.add(band);
        bandGeo.dispose();
    }

    // 4. Capital & Modular 2.000m Entablature (or Shattered Ruin Crown)
    const shaftTopY = L.shaftBaseY + L.shaftH - 0.012;
    if (!isShattered) {
        const echinusPts = [
            [0, 0],
            [L.rShaftTop + 0.01, 0],
            [L.rShaftTop + 0.055, L.capH * 0.35],
            [L.rShaftTop + 0.145, L.capH * 0.72],
            [L.rShaftTop + 0.155, L.capH],
            [0, L.capH]
        ];
        const capitalEchinus = markNamedPart(makeMesh('pillar_capital_echinus', makeLatheProfile(echinusPts, 20, null, 34), matTrim));
        capitalEchinus.position.set(0, shaftTopY - 0.01, 0);
        animGroup.add(capitalEchinus);

        const abacus = markNamedPart(makeMesh(
            'pillar_capital_abacus',
            bakeConvexEdgeHighlight(makeRoundedBox(0.88, 0.12, 0.72, 0.016, 2, L.smoothness)),
            matStone
        ));
        abacus.position.set(0, shaftTopY + L.capH - 0.04, 0);
        animGroup.add(abacus);

        const voluteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.08, -0.08], [0.08, -0.08], [0.11, 0.0], [0.07, 0.09], [-0.07, 0.09], [-0.11, 0.0]],
            0.14, 0.012, { axis: 'z', cornerRadius: 0.018 }
        ));
        for (const sx of [-0.36, 0.36]) {
            for (const sz of [-0.28, 0.28]) {
                const vol = makeMesh(`capital_volute_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, voluteGeo, matBronze);
                vol.position.set(sx, shaftTopY + L.capH - 0.11, sz);
                animGroup.add(vol);
            }
        }
        voluteGeo.dispose();

        const architrave = markNamedPart(makeMesh(
            'ruin_architrave_beam',
            makeRoundedBox(L.wallW, L.architraveH * 0.64, L.architraveD, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matStone
        ));
        architrave.position.set(0, L.wallH - L.architraveH * 0.68, 0);
        animGroup.add(architrave);

        const cornice = markNamedPart(makeMesh(
            'ruin_cornice_cap',
            makeRoundedBox(L.wallW, L.architraveH * 0.38, L.architraveD + 0.09, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        cornice.position.set(0, L.wallH - L.architraveH * 0.19, 0);
        animGroup.add(cornice);

        for (const sgn of [-1, 1]) {
            const frieze = makeMesh(
                `architrave_frieze_${sgn > 0 ? 'f' : 'b'}`,
                makeRecessedPanel(1.56, L.architraveH * 0.44, 0.05, 0.032, 0.024, 0.008),
                matDeep
            );
            frieze.position.set(0, L.wallH - L.architraveH * 0.68, sgn * (L.architraveD * 0.5 + 0.014));
            if (sgn < 0) frieze.rotation.y = Math.PI;
            animGroup.add(frieze);
        }

        const dentilGeo = makeRoundedBox(0.08, 0.048, 0.042, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            for (let d = -4; d <= 4; d++) {
                if (!isIntact && (d === 2 || d === -3)) continue;
                const dentil = makeMesh(`cornice_dentil_${sgn > 0 ? 'f' : 'b'}_${d + 5}`, dentilGeo, matStone);
                dentil.position.set(d * 0.20, L.wallH - L.architraveH * 0.39, sgn * (L.architraveD * 0.5 + 0.024));
                animGroup.add(dentil);
            }
        }
        dentilGeo.dispose();

        if (!isIntact) {
            const notchBlock = makeMesh('ruin_crack_stone', bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11, { scaleX: 1.4, scaleY: 0.7, scaleZ: 0.9, seed: 11 }))), matDeep);
            notchBlock.position.set(0.58, L.wallH - L.architraveH * 0.12, 0.12);
            animGroup.add(notchBlock);
        }
    } else {
        const crownShearGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rShaftTop * 0.92, {
            wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.6, scaleX: 1.05, scaleY: 0.72, scaleZ: 0.96, seed: 29
        })));
        const crownShear = markNamedPart(makeMesh('pillar_shattered_crown', crownShearGeo, matTrim));
        crownShear.position.set(0.02, shaftTopY + 0.04, -0.01);
        crownShear.rotation.set(0.18, 0.4, -0.22);
        animGroup.add(crownShear);

        const shardOffsets = [
            [-0.14, 0.12, 0.08, 0.09, 0.3],
            [0.12, 0.08, -0.10, 0.075, -0.5]
        ];
        for (let si = 0; si < shardOffsets.length; si++) {
            const s = shardOffsets[si];
            const shard = makeMesh(
                `pillar_crown_shard_${si + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(s[3], { amp: 0.22, scaleY: 1.35, seed: 41 + si }))),
                matStone
            );
            shard.position.set(s[0], shaftTopY + s[1], s[2]);
            shard.rotation.set(s[4], si * 1.1, -s[4] * 0.6);
            animGroup.add(shard);
        }
    }

    // 5. Fallen Ruin Rubble & Creeping Vines / Moss
    if (ruinState !== 'intact') {
        const fallenDrumPts = [
            [0, 0], [0.16, 0], [0.17, 0.02], [0.165, 0.28], [0.15, 0.30], [0, 0.30]
        ];
        const fallenDrum = markNamedPart(makeMesh('ruin_fallen_drum', makeLatheProfile(fallenDrumPts, 14, null, 30), matStone));
        fallenDrum.position.set(-0.68, L.baseH + 0.13, 0.12);
        fallenDrum.rotation.set(0.14, 0.55, Math.PI * 0.5 - 0.06);
        animGroup.add(fallenDrum);

        const rubbleCoords = [
            [0.64, L.baseH + 0.055, 0.16, 0.095],
            [0.78, L.baseH + 0.042, -0.14, 0.075],
            [-0.56, L.baseH + 0.048, -0.18, 0.082],
            [0.52, L.baseH + 0.036, -0.22, 0.064]
        ];
        for (let ri = 0; ri < rubbleCoords.length; ri++) {
            const rc = rubbleCoords[ri];
            const rock = makeMesh(
                `ruin_rubble_${ri + 1}`,
                bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rc[3], { wSeg: 6, hSeg: 5, amp: 0.22, scaleY: 0.72, seed: 73 + ri }))),
                ri % 2 === 0 ? matTrim : matStone
            );
            rock.position.set(rc[0], rc[1], rc[2]);
            rock.rotation.set(rand() * 0.4, rand() * Math.PI, rand() * 0.4);
            animGroup.add(rock);
        }
    }

    const vinePts = [
        [-0.36, L.baseH + 0.02, 0.28],
        [-0.34, L.shaftBaseY + 0.12, 0.26],
        [-0.14, L.shaftBaseY + L.shaftH * 0.34, 0.32],
        [0.24, L.shaftBaseY + L.shaftH * 0.58, 0.22],
        [0.28, L.shaftBaseY + L.shaftH * 0.82, -0.14],
        [0.08, shaftTopY - 0.02, -0.26]
    ];
    const vineStem = markNamedPart(makeMesh(
        'ruin_creeping_vine',
        makeTaperedTube(vinePts, [0.026, 0.022, 0.020, 0.016, 0.013, 0.008], 24, 7),
        matVine
    ));
    animGroup.add(vineStem);

    const mossSpots = [
        [-0.36, L.baseH + 0.01, 0.24, 0.14],
        [0.38, L.baseH + 0.01, -0.22, 0.13],
        [-0.72, L.baseH + 0.01, -0.18, 0.12]
    ];
    for (let mi = 0; mi < mossSpots.length; mi++) {
        const ms = mossSpots[mi];
        const clump = makeGroundFoliageClump(`ruin_moss_clump_${mi + 1}`, matMoss, {
            blades: 7, width: ms[3], height: ms[3] * 1.15, tiltDeg: 28, shadow: true
        });
        clump.position.set(ms[0], ms[1], ms[2]);
        clump.rotation.y = mi * 1.7;
        animGroup.add(clump);
    }

    // 6. Optional Flanking Ancient Bronze Brazier & Glowing Ember Core
    if (hasBrazier) {
        const brazierX = 0.66;
        const brazierZ = 0.02;
        const pedMesh = markNamedPart(makeMesh(
            'brazier_stone_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.44, 0.32, 0.014, 1, L.smoothness)),
            matTrim
        ));
        pedMesh.position.set(brazierX, L.baseH + 0.21, brazierZ);
        animGroup.add(pedMesh);

        const bowlPts = [
            [0, 0], [0.08, 0], [0.06, 0.08], [L.rBrazier * 0.85, 0.14],
            [L.rBrazier * 1.15, 0.24], [L.rBrazier * 1.02, 0.25], [L.rBrazier * 0.72, 0.15], [0, 0.14]
        ];
        const bowl = markNamedPart(makeMesh('brazier_bronze_bowl', makeLatheProfile(bowlPts, 16, null, 32), matBronze));
        bowl.position.set(brazierX, L.baseH + 0.42, brazierZ);
        animGroup.add(bowl);

        const emberCore = markNamedPart(makeMesh(
            'brazier_ember_core',
            makeFaceted(new THREE.OctahedronGeometry(0.082, 1)),
            matGlow, false
        ));
        emberCore.scale.set(1.05, 0.82, 1.05);
        emberCore.position.set(brazierX, L.baseH + 0.64, brazierZ);
        animGroup.add(emberCore);

        const collarGeo = new THREE.TorusGeometry(L.rBrazier * 1.06, 0.014, 6, 16);
        collarGeo.rotateX(Math.PI * 0.5);
        const bowlRim = makeMesh('brazier_rim_ring', collarGeo, matBronze);
        bowlRim.position.set(brazierX, L.baseH + 0.65, brazierZ);
        animGroup.add(bowlRim);
        collarGeo.dispose();
    }

    // 7. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    if (!isShattered) {
        addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider([stylobate, plinthLower, plinthUpper], { name: 'col_ruin_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftMeshes, { name: 'col_ruin_pillar', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}