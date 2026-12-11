// Asset: obsidian_glass_spire | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Monumental 16D stepped obsidian-and-smoked-glass skyline spire with cantilevered observatory & helical crown.
export const meta = {
    id: 'obsidian_glass_spire',
    name: 'Obsidian Glass Spire',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'observation_spire'],
    sceneTags: ['landmark', 'spire', 'obsidian', 'glass', 'tower', 'skyscraper', 'city', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_gold', options: ['obsidian_gold', 'midnight_cyan', 'smoked_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        tierSegments: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.06, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian & Gold Spire',
            values: { colorway: 'obsidian_gold', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Civic Needle',
            values: { colorway: 'midnight_cyan', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Grand Sovereign Spire',
            values: { colorway: 'obsidian_gold', accentColor: '#FFBE42', spireRatio: 1.12, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Midnight Beacon Spire',
            values: { colorway: 'midnight_cyan', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Citadel Spire',
            values: { colorway: 'smoked_crimson', accentColor: '#FF3B6B', spireRatio: 1.08, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['obsidian_plaza_fountain', 'glass_skybridge_span', 'metro_monorail_station', 'city_solar_streetlamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_gold', 'midnight_cyan', 'smoked_crimson'], 'obsidian_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.06, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16D_world_landmark',
        rigClass: 'static_diorama',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_gold: {
            plinth: '#323842',
            obsidian: '#1C212A',
            glass: '#3D6278',
            trim: '#D4A24C',
            interior: '#13171F',
            glow: '#FF9E2C'
        },
        midnight_cyan: {
            plinth: '#2A3240',
            obsidian: '#171E2A',
            glass: '#2B6D88',
            trim: '#B8C4D0',
            interior: '#101620',
            glow: '#00E5FF'
        },
        smoked_crimson: {
            plinth: '#383036',
            obsidian: '#221A22',
            glass: '#66384E',
            trim: '#C98268',
            interior: '#181218',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        smooth: roleProfile.smoothness || 2.45,
        stepW: 11.4 * S,
        stepH: 0.48 * S,
        plinthW: 10.0 * S,
        plinthH: 1.60 * S,
        podiumW: 7.4 * S,
        podiumH: 3.20 * S,
        tierBaseW: 5.4 * S,
        tierTotalH: 16.8 * S * spireRatio,
        crownH: 4.60 * S * spireRatio,
        mastH: 2.20 * S * spireRatio,
        rBeacon: 0.30 * S
    });

    const matPlinth = makeMat('mat_spire_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_spire_obsidian', 'primary_surface', {
        color: pal.obsidian, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.28,
        clearcoat: 0.24, clearcoatRoughness: 0.24,
        microTexture: true, microKind: 'panel_lines', weathering: 'none'
    });
    const matGlass = makeMat('mat_spire_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.22, hdrMetalness: 0.35,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide,
        transparentLayer: 'outer'
    });
    const matTrim = makeMat('mat_spire_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'none'
    });
    const matInterior = makeMat('mat_spire_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.84, metalness: 0.04
    });
    const matGlow = makeMat('mat_spire_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spire_plinth) matByName.mat_spire_plinth.color.set(p.plinth);
        if (matByName.mat_spire_obsidian) matByName.mat_spire_obsidian.color.set(p.obsidian);
        if (matByName.mat_spire_glass) matByName.mat_spire_glass.color.set(p.glass);
        if (matByName.mat_spire_trim) matByName.mat_spire_trim.color.set(p.trim);
        if (matByName.mat_spire_interior) matByName.mat_spire_interior.color.set(p.interior);
        if (matByName.mat_spire_glow) {
            matByName.mat_spire_glow.color.set(g);
            setDayEmissive(matByName.mat_spire_glow, g, 0.35);
            setNightEmissive(matByName.mat_spire_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Plaza Apron, Main Plinth & Entry Stairs ----
    const baseStep = markNamedPart(makeMesh(
        'spire_plaza_apron',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.10 * S, 1, L.smooth),
        matPlinth
    ));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinth = markNamedPart(makeMesh(
        'spire_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.16 * S, 2, L.smooth, 0.96),
        matObsidian
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthRim = makeMesh(
        'spire_plinth_trim_band',
        makeRoundedBox(L.plinthW + 0.18 * S, 0.18 * S, L.plinthW + 0.18 * S, 0.05 * S, 1, L.smooth),
        matTrim
    );
    plinthRim.position.set(0, L.plinthH - 0.12 * S, 0);
    animGroup.add(plinthRim);

    for (let si = 0; si < 3; si++) {
        const stairH = (L.plinthH / 3) * (3 - si);
        const stairW = (3.6 + si * 0.55) * S;
        const stairD = 0.52 * S;
        const stairZ = L.plinthW * 0.5 + 0.22 * S + si * 0.54 * S;
        const stair = makeMesh(
            `spire_entry_stair_${si + 1}`,
            makeRoundedBox(stairW, stairH, stairD, 0.05 * S, 1, L.smooth),
            matPlinth
        );
        stair.position.set(0, stairH * 0.5, stairZ);
        animGroup.add(stair);
    }

    const bollardGeo = makeRoundedBox(0.44 * S, 0.96 * S, 0.44 * S, 0.07 * S, 1, L.smooth, 0.84);
    for (const [bx, bz, tag] of [
        [-0.64, 0.86, 'fl'], [0.64, 0.86, 'fr'],
        [-0.64, -0.86, 'bl'], [0.64, -0.86, 'br']
    ]) {
        const bol = makeMesh(`spire_plinth_bollard_${tag}`, bollardGeo, matTrim);
        placeOnPlinth(bol, plinth, { xRatio: bx, zRatio: bz, margin: 0.22 * S, embed: 0.05 * S });
        animGroup.add(bol);
    }
    bollardGeo.dispose();

    // ---- 2. Grand Podium, Recessed Entry Vestibule, Canopy & 512px Plaque ----
    const podiumBaseY = L.plinthH - 0.04 * S;
    const podium = markNamedPart(makeMesh(
        'spire_podium_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.podiumW, L.podiumH, L.podiumW, 0.16 * S, 2, L.smooth, 0.94)),
        matObsidian
    ));
    podium.position.set(0, podiumBaseY + L.podiumH * 0.5, 0);
    animGroup.add(podium);

    const podiumCornice = markNamedPart(makeMesh(
        'spire_podium_cornice',
        makeRoundedBox(L.podiumW + 0.42 * S, 0.36 * S, L.podiumW + 0.42 * S, 0.08 * S, 1, L.smooth),
        matTrim
    ));
    podiumCornice.position.set(0, podiumBaseY + L.podiumH - 0.14 * S, 0);
    animGroup.add(podiumCornice);

    const entryPortal = markNamedPart(makeMesh(
        'spire_entry_vestibule',
        makeRecessedPanel(2.70 * S, 2.15 * S, 0.72 * S, 0.28 * S, 0.48 * S, 0.06 * S),
        matInterior
    ));
    entryPortal.position.set(0, podiumBaseY + 1.12 * S, L.podiumW * 0.5 + 0.08 * S);
    animGroup.add(entryPortal);

    const entryGlass = makeMesh(
        'spire_entry_transom_glass',
        makeRoundedBox(2.04 * S, 1.56 * S, 0.10 * S, 0.03 * S, 1, L.smooth),
        matGlass,
        false
    );
    entryGlass.position.set(0, podiumBaseY + 1.12 * S, L.podiumW * 0.5 + 0.04 * S);
    animGroup.add(entryGlass);

    const entryCanopy = markNamedPart(makeMesh(
        'spire_entry_canopy',
        makeRoundedBox(3.40 * S, 0.20 * S, 1.45 * S, 0.05 * S, 1, L.smooth),
        matTrim
    ));
    entryCanopy.position.set(0, podiumBaseY + 2.26 * S, L.podiumW * 0.5 + 0.78 * S);
    animGroup.add(entryCanopy);

    for (const sx of [-1, 1]) {
        const rod = makeStrutBetween(
            `spire_canopy_rod_${sx > 0 ? 'l' : 'r'}`,
            [sx * 1.42 * S, podiumBaseY + 2.92 * S, L.podiumW * 0.5 - 0.02 * S],
            [sx * 1.42 * S, podiumBaseY + 2.28 * S, L.podiumW * 0.5 + 1.30 * S],
            0.055 * S,
            matTrim,
            { embed: 0.04 * S, radialSeg: 8 }
        );
        animGroup.add(rod);
    }

    const matPlaque = makeCanvasDecal('mat_spire_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(68, h * 0.24);
        ctx2d.lineTo(92, h * 0.5);
        ctx2d.lineTo(68, h * 0.76);
        ctx2d.lineTo(44, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F2EFE9';
        ctx2d.font = 'bold 40px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('OBSIDIAN SPIRE', 114, h * 0.44, w - 144);
        ctx2d.fillStyle = pal.trim;
        ctx2d.font = '600 20px sans-serif';
        ctx2d.fillText('OBSERVATORY · SECTOR 01', 116, h * 0.72, w - 144);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('spire_dedication_plaque', podium, matPlaque, [2.75 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 1.04 * S], surfaceOffset: 0.024 * S, parent: animGroup
    });

    const sideBayGeo = makeRecessedPanel(3.40 * S, 1.95 * S, 0.36 * S, 0.24 * S, 0.22 * S, 0.04 * S);
    const sideGlassGeo = makeRoundedBox(2.85 * S, 1.44 * S, 0.08 * S, 0.02 * S, 1, L.smooth);
    for (const [tag, px, pz, ry] of [
        ['back', 0, -(L.podiumW * 0.5 + 0.06 * S), Math.PI],
        ['left', L.podiumW * 0.5 + 0.06 * S, 0, Math.PI * 0.5],
        ['right', -(L.podiumW * 0.5 + 0.06 * S), 0, -Math.PI * 0.5]
    ]) {
        const bay = makeMesh(`spire_podium_bay_${tag}`, sideBayGeo, matInterior);
        bay.position.set(px, podiumBaseY + 1.32 * S, pz);
        bay.rotation.y = ry;
        animGroup.add(bay);
        const bayGlass = makeMesh(`spire_podium_glass_${tag}`, sideGlassGeo, matGlass, false);
        bayGlass.position.set(px, podiumBaseY + 1.32 * S, pz);
        bayGlass.rotation.y = ry;
        animGroup.add(bayGlass);
    }
    sideBayGeo.dispose();
    sideGlassGeo.dispose();

    const pilGeo = makeRoundedBox(0.68 * S, L.podiumH - 0.14 * S, 0.68 * S, 0.08 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pil = makeMesh(`spire_podium_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matPlinth);
            pil.position.set(sx * (L.podiumW * 0.48), podiumBaseY + L.podiumH * 0.5 - 0.04 * S, sz * (L.podiumW * 0.48));
            animGroup.add(pil);
        }
    }
    pilGeo.dispose();

    // ---- 3. Stepped Obsidian & Glass Setback Tiers ----
    const tiersStartY = podiumBaseY + L.podiumH - 0.06 * S;
    const tierColliderNodes = [];
    let curY = tiersStartY;
    let curW = L.tierBaseW;
    let obsTierY = tiersStartY + L.tierTotalH * 0.56;
    let obsTierHalfW = L.tierBaseW * 0.42;

    for (let sx of [-1, 1]) {
        for (let sz of [-1, 1]) {
            const buttress = makeStrutBetween(
                `spire_flying_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.podiumW * 0.44), tiersStartY - 0.08 * S, sz * (L.podiumW * 0.44)],
                [sx * (L.tierBaseW * 0.44), tiersStartY + 3.4 * S, sz * (L.tierBaseW * 0.44)],
                [0.24 * S, 0.16 * S],
                matTrim,
                { embed: 0.08 * S, radialSeg: 8 }
            );
            animGroup.add(buttress);
        }
    }

    const tierWeights = [];
    let weightSum = 0;
    for (let ti = 0; ti < L.tierSegments; ti++) {
        const wFactor = 1.0 - ti * 0.14;
        tierWeights.push(wFactor);
        weightSum += wFactor;
    }

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const tH = L.tierTotalH * (tierWeights[ti] / weightSum);
        const taper = 0.84;
        const coreW = curW * 0.78;
        const glassW = curW;

        const core = markNamedPart(makeMesh(
            `spire_tier${ti + 1}_obsidian_core`,
            bakeConvexEdgeHighlight(makeRoundedBox(coreW, tH, coreW, 0.10 * S, 2, L.smooth, taper)),
            matObsidian
        ));
        core.position.set(0, curY + tH * 0.5, 0);
        animGroup.add(core);
        tierColliderNodes.push(core);

        const glassSleeve = markNamedPart(makeMesh(
            `spire_tier${ti + 1}_glass_curtain`,
            makeRoundedBox(glassW, tH - 0.24 * S, glassW, 0.14 * S, 2, L.smooth, taper),
            matGlass,
            false
        ));
        glassSleeve.position.set(0, curY + tH * 0.5, 0);
        animGroup.add(glassSleeve);

        const topW = glassW * taper;
        const ring = makeMesh(
            `spire_tier${ti + 1}_terrace_ring`,
            makeRoundedBox(topW + 0.46 * S, 0.30 * S, topW + 0.46 * S, 0.07 * S, 1, L.smooth),
            matTrim
        );
        ring.position.set(0, curY + tH - 0.10 * S, 0);
        animGroup.add(ring);

        const finW = Math.max(0.24 * S, curW * 0.085);
        const finGeo = makeRoundedBox(finW, tH - 0.12 * S, finW, 0.05 * S, 1, L.smooth, 0.84);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const fin = makeMesh(`spire_tier${ti + 1}_fin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finGeo, matObsidian);
                fin.position.set(sx * (glassW * 0.46), curY + tH * 0.5, sz * (glassW * 0.46));
                animGroup.add(fin);
            }
        }
        finGeo.dispose();

        const slitGeo = makeRoundedBox(0.26 * S, tH * 0.62, 0.12 * S, 0.03 * S, 1, L.smooth);
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`spire_tier${ti + 1}_accent_slit_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, curY + tH * 0.52, sz * (glassW * 0.47 + 0.04 * S));
            animGroup.add(slit);
        }
        slitGeo.dispose();

        if (ti === Math.min(1, L.tierSegments - 1)) {
            obsTierY = curY + tH * 0.58;
            obsTierHalfW = glassW * 0.46;
        }

        curY += tH - 0.04 * S;
        curW = topW * 0.88;
    }

    // ---- 4. Hero Asymmetric Focal Accents (+X Cantilevered Observatory Pod & -X Telemetry Fin) ----
    const podX = obsTierHalfW + 1.05 * S;
    const podBase = markNamedPart(makeMesh(
        'spire_observatory_pod_deck',
        makeRoundedBox(2.20 * S, 0.42 * S, 2.35 * S, 0.10 * S, 2, L.smooth),
        matObsidian
    ));
    podBase.position.set(podX, obsTierY, 0);
    animGroup.add(podBase);

    const podGlass = markNamedPart(makeMesh(
        'spire_observatory_pod_dome',
        makeRoundedBox(1.88 * S, 1.24 * S, 1.98 * S, 0.34 * S, 2, L.smooth, 0.86),
        matGlass,
        false
    ));
    podGlass.position.set(podX + 0.04 * S, obsTierY + 0.78 * S, 0);
    animGroup.add(podGlass);

    const podCap = makeMesh(
        'spire_observatory_pod_cap',
        makeRoundedBox(1.66 * S, 0.22 * S, 1.76 * S, 0.06 * S, 1, L.smooth),
        matTrim
    );
    podCap.position.set(podX + 0.04 * S, obsTierY + 1.42 * S, 0);
    animGroup.add(podCap);

    const podRimGlow = makeMesh(
        'spire_observatory_pod_glow',
        makeRoundedBox(2.26 * S, 0.12 * S, 2.40 * S, 0.03 * S, 1, L.smooth),
        matGlow,
        false
    );
    podRimGlow.position.set(podX, obsTierY + 0.16 * S, 0);
    animGroup.add(podRimGlow);

    for (const sz of [-0.72 * S, 0.72 * S]) {
        const podStrut = makeStrutBetween(
            `spire_observatory_strut_${sz > 0 ? 'f' : 'b'}`,
            [obsTierHalfW - 0.14 * S, obsTierY - 1.95 * S, sz],
            [podX + 0.45 * S, obsTierY - 0.10 * S, sz],
            [0.14 * S, 0.11 * S],
            matTrim,
            { embed: 0.06 * S, radialSeg: 8 }
        );
        animGroup.add(podStrut);
    }

    const telemetryFin = markNamedPart(makeMesh(
        'spire_asymmetric_telemetry_fin',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 4.4 * S, 0.92 * S, 0.06 * S, 1, L.smooth, 0.52)),
        matTrim
    ));
    telemetryFin.position.set(-(curW * 0.56 + 0.16 * S), curY - 0.9 * S, 0);
    animGroup.add(telemetryFin);

    // ---- 5. Faceted Obsidian-Glass Crown, Helical Ribbon & Aviation Mast ----
    const crownBaseY = curY;
    const crownCollar = markNamedPart(makeMesh(
        'spire_crown_collar',
        makeRoundedBox(curW + 0.52 * S, 0.48 * S, curW + 0.52 * S, 0.08 * S, 1, L.smooth),
        matTrim
    ));
    crownCollar.position.set(0, crownBaseY + 0.16 * S, 0);
    animGroup.add(crownCollar);

    const crownCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(curW * 0.44, L.crownH * 0.92, 8)));
    const crownCore = makeMesh('spire_crown_obsidian_core', crownCoreGeo, matObsidian);
    crownCore.position.set(0, crownBaseY + L.crownH * 0.46, 0);
    animGroup.add(crownCore);
    crownCoreGeo.dispose();

    const crownGlassGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(curW * 0.62, L.crownH, 8)));
    const crownPrism = markNamedPart(makeMesh('spire_crown_glass_prism', crownGlassGeo, matGlass, false));
    crownPrism.position.set(0, crownBaseY + L.crownH * 0.5, 0);
    animGroup.add(crownPrism);
    crownGlassGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => (curW * 0.66) * (1 - 0.78 * t) + 0.12 * S,
        crownBaseY - 2.6 * S,
        crownBaseY + L.crownH * 0.84,
        { turns: 1.75, samples: 34, thickness: 0.12 * S, width: 0.28 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('spire_helical_trim', ribbonGeo, matTrim)));
    ribbonGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.crownH * 0.68, 0.52 * S, 0.05 * S, 1, L.smooth, 0.45));
    for (const [tag, bx, bz, ry] of [
        ['f', 0, curW * 0.52, 0],
        ['b', 0, -curW * 0.52, Math.PI],
        ['l', curW * 0.52, 0, Math.PI * 0.5],
        ['r', -curW * 0.52, 0, -Math.PI * 0.5]
    ]) {
        const blade = makeMesh(`spire_crown_blade_${tag}`, bladeGeo, matObsidian);
        blade.position.set(bx, crownBaseY + L.crownH * 0.30, bz);
        blade.rotation.y = ry;
        animGroup.add(blade);
    }
    bladeGeo.dispose();

    const mastBaseY = crownBaseY + L.crownH - 0.22 * S;
    const mastGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.20 * S, L.mastH * 0.18],
        [0.12 * S, L.mastH * 0.62],
        [0.06 * S, L.mastH],
        [0, L.mastH]
    ], 10);
    const mast = markNamedPart(makeMesh('spire_antenna_mast', mastGeo, matTrim));
    mast.position.set(0, mastBaseY, 0);
    animGroup.add(mast);
    mastGeo.dispose();

    const beacon = markNamedPart(makeMesh('spire_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 10, 8), matGlow, false));
    beacon.position.set(0, mastBaseY + L.mastH + L.rBeacon * 0.65, 0);
    animGroup.add(beacon);

    // ---- 6. Optional Plaza Corner Floodlights ----
    if (hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.82 * S, 0.56 * S, 0.08 * S, 1, L.smooth, 0.88);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [fx, fz, tag] of [
            [-0.84, 0.84, 'fr'], [0.84, 0.84, 'fl'],
            [-0.84, -0.84, 'br'], [0.84, -0.84, 'bl']
        ]) {
            const post = makeMesh(`spire_floodlight_${tag}`, lampGeo, matPlinth);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.24 * S, embed: 0.05 * S });
            animGroup.add(post);
            const lens = makeMesh(`spire_flood_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.48 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // ---- 7. Sockets & Analytical Architecture Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.podiumW * 0.5 + 1.15 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, mastBaseY + L.mastH + L.rBeacon * 1.9, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [podX + 1.12 * S, obsTierY + 0.78 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseStep, plinth, podium], { name: 'col_spire_podium', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(tierColliderNodes, { name: 'col_spire_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([crownPrism, mast], { name: 'col_spire_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}