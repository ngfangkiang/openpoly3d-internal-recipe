// Asset: terraforming_spire | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16D_world_landmark) | Rig: static_diorama
// Height: ~28.5m atmospheric processor spire with modular ion-collector rings & telemetry mast

export const meta = {
    id: 'terraforming_spire',
    name: 'Atmospheric Terraforming Spire',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'atmosphere_processor'],
    sceneTags: ['landmark', 'terraforming', 'spire', 'tower', 'scifi', 'space', 'colony', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'martian_ochre', 'obsidian_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        tierSegments: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.94, max: 1.06, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Spire',
            values: { colorway: 'orbital_white', accentColor: '', spireRatio: 1.0, tierSegments: 3, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Outpost Condenser',
            values: { colorway: 'martian_ochre', accentColor: '', spireRatio: 0.9, tierSegments: 2, hasFloodlights: false, nightMode: false, scale: 0.95 }
        },
        grand_max: {
            label: 'Grand Terraforming Array',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', spireRatio: 1.12, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.06 }
        },
        night_or_state: {
            label: 'Night Ionizer Active',
            values: { colorway: 'obsidian_teal', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 3, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Arid Frontier Spire',
            values: { colorway: 'martian_ochre', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 4, hasFloodlights: false, nightMode: false, scale: 0.98 }
        }
    },
    relatedAssets: ['colony_hab_dome', 'orbital_landing_pad', 'planetary_rover_mk4', 'solar_array_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'martian_ochre', 'obsidian_teal'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 2, 4, 3);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.94, 1.06, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#E6ECF2',
            concrete: '#6E7682',
            frame: '#3A424D',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            glass: '#8FD3F4',
            glow: '#00E5FF'
        },
        martian_ochre: {
            hull: '#D8A47F',
            concrete: '#7A6458',
            frame: '#3E3634',
            metal: '#C2B8AD',
            brass: '#D49442',
            glass: '#89C8D9',
            glow: '#FF9E2C'
        },
        obsidian_teal: {
            hull: '#384352',
            concrete: '#2A303A',
            frame: '#20252E',
            metal: '#9EB3C2',
            brass: '#4ECDC4',
            glass: '#64DFDF',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        hasFloodlights,
        stepW: 11.4 * S,
        stepH: 0.48 * S,
        plinthW: 10.2 * S,
        plinthH: 1.55 * S,
        tier2W: 7.4 * S,
        tier2H: 2.75 * S,
        shaftH: 16.4 * S * spireRatio,
        rShaftBase: 2.45 * S,
        rShaftWaist: 1.65 * S,
        rShaftTop: 1.18 * S,
        crownH: 4.35 * S * spireRatio,
        needleH: 3.15 * S * spireRatio,
        smooth: roleProfile.smoothness || 2.4
    });

    const matHull = makeMat('mat_ts_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.50, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.45
    });
    const matConcrete = makeMat('mat_ts_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.55
    });
    const matFrame = makeMat('mat_ts_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.62, metalness: 0.18,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.40
    });
    const matMetal = makeMat('mat_ts_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', normalScale: 0.35
    });
    const matBrass = makeMat('mat_ts_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_ts_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ts_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ts_hull) matByName.mat_ts_hull.color.set(p.hull);
        if (matByName.mat_ts_concrete) matByName.mat_ts_concrete.color.set(p.concrete);
        if (matByName.mat_ts_frame) matByName.mat_ts_frame.color.set(p.frame);
        if (matByName.mat_ts_metal) matByName.mat_ts_metal.color.set(p.metal);
        if (matByName.mat_ts_brass) matByName.mat_ts_brass.color.set(p.brass);
        if (matByName.mat_ts_glass) matByName.mat_ts_glass.color.set(p.glass);
        if (matByName.mat_ts_glow) {
            matByName.mat_ts_glow.color.set(g);
            setDayEmissive(matByName.mat_ts_glow, g, 0.38);
            setNightEmissive(matByName.mat_ts_glow, g, 1.65);
        }
    });

    // 1. Stepped Foundation Plinth & Reactor Deck (strict >= 15mm step clearance)
    const baseStepGeo = makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.12 * S, 1, L.smooth);
    const baseStep = markNamedPart(makeMesh('terra_plinth_step', baseStepGeo, matConcrete));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);
    baseStepGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.18 * S, 2, L.smooth, 0.96));
    const plinth = markNamedPart(makeMesh('terra_plinth_base', plinthGeo, matFrame));
    plinth.position.set(0, L.stepH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const plinthTopY = L.stepH + L.plinthH - 0.04 * S;

    const tier2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.16 * S, 2, L.smooth, 0.90));
    const tier2 = markNamedPart(makeMesh('terra_reactor_deck', tier2Geo, matHull));
    tier2.position.set(0, plinthTopY + L.tier2H * 0.5 - 0.04 * S, 0);
    animGroup.add(tier2);
    tier2Geo.dispose();

    const tier2TopY = plinthTopY + L.tier2H - 0.04 * S;

    const corniceGeo = makeRoundedBox(L.tier2W * 0.94, 0.38 * S, L.tier2W * 0.94, 0.08 * S, 1, L.smooth);
    const cornice = markNamedPart(makeMesh('terra_deck_cornice', corniceGeo, matMetal));
    cornice.position.set(0, tier2TopY - 0.12 * S, 0);
    animGroup.add(cornice);
    corniceGeo.dispose();

    // Corner Structural Pilasters & Plinth Bollards
    const pilGeo = makeRoundedBox(0.68 * S, L.tier2H - 0.28 * S, 0.68 * S, 0.08 * S, 1, L.smooth);
    const bolGeo = makeRoundedBox(0.46 * S, 0.95 * S, 0.46 * S, 0.06 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`terra_deck_pilaster_${tag}`, pilGeo, matFrame);
            pil.position.set(sx * (L.tier2W * 0.45), plinthTopY + L.tier2H * 0.5 - 0.08 * S, sz * (L.tier2W * 0.45));
            animGroup.add(pil);

            const bol = makeMesh(`terra_plinth_bollard_${tag}`, bolGeo, matBrass);
            bol.position.set(sx * (L.plinthW * 0.44), plinthTopY + 0.44 * S, sz * (L.plinthW * 0.44));
            animGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    // 2. Front Airlock Vestibule (+Z), Canopy & 512px Sector Signage
    const entryGeo = makeRecessedPanel(2.65 * S, 2.05 * S, 0.72 * S, 0.30 * S, 0.44 * S, 0.06 * S);
    const entryPortal = markNamedPart(makeMesh('terra_entry_vestibule', entryGeo, matFrame));
    entryPortal.position.set(0, plinthTopY + 0.98 * S, L.tier2W * 0.49 + 0.12 * S);
    animGroup.add(entryPortal);
    entryGeo.dispose();

    const canopyGeo = makeRoundedBox(3.15 * S, 0.24 * S, 1.08 * S, 0.05 * S, 1, L.smooth);
    const entryCanopy = makeMesh('terra_entry_canopy', canopyGeo, matMetal);
    entryCanopy.position.set(0, plinthTopY + 2.08 * S, L.tier2W * 0.49 + 0.28 * S);
    animGroup.add(entryCanopy);
    canopyGeo.dispose();

    const doorLightGeo = makeRoundedBox(1.55 * S, 0.14 * S, 0.12 * S, 0.03 * S, 1, L.smooth);
    const doorLight = makeMesh('terra_entry_beacon_bar', doorLightGeo, matGlow, false);
    doorLight.position.set(0, plinthTopY + 1.94 * S, L.tier2W * 0.49 + 0.50 * S);
    animGroup.add(doorLight);
    doorLightGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_ts_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 36, 18, h - 72);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATMO-SPIRE 04', 76, h * 0.40, w - 110);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('O2 SYNTHESIS // SECTOR 7G', 76, h * 0.72, w - 110);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('terra_sector_plaque', tier2, matPlaque, [2.75 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.88 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Side Observation Viewports (+X / -X) & Back-3/4 Exhaust Heat-Sink Array (-Z)
    const portFrameGeo = makeRoundedBox(0.24 * S, 1.05 * S, 2.35 * S, 0.05 * S, 1, L.smooth);
    const portGlassGeo = makeRoundedBox(0.14 * S, 0.78 * S, 2.02 * S, 0.03 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const pFrame = makeMesh(`terra_viewport_frame_${sideTag}`, portFrameGeo, matFrame);
        pFrame.position.set(sx * (L.tier2W * 0.48 + 0.04 * S), plinthTopY + 1.45 * S, 0.15 * S);
        animGroup.add(pFrame);
        const pGlass = makeMesh(`terra_viewport_glass_${sideTag}`, portGlassGeo, matGlass, false);
        pGlass.position.set(sx * (L.tier2W * 0.48 + 0.11 * S), plinthTopY + 1.45 * S, 0.15 * S);
        animGroup.add(pGlass);
    }
    portFrameGeo.dispose();
    portGlassGeo.dispose();

    const rearBayGeo = makeRecessedPanel(3.4 * S, 1.85 * S, 0.62 * S, 0.28 * S, 0.36 * S, 0.05 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('terra_rear_heatsink_bay', rearBayGeo, matFrame));
    rearBay.position.set(0, plinthTopY + 1.28 * S, -(L.tier2W * 0.49 + 0.10 * S));
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const finGeo = makeRoundedBox(2.55 * S, 0.14 * S, 0.26 * S, 0.03 * S, 1, L.smooth);
    for (let fi = 0; fi < 3; fi++) {
        const hFin = makeMesh(`terra_rear_cooling_fin_${fi + 1}`, finGeo, matMetal);
        hFin.position.set(0, plinthTopY + (0.78 + fi * 0.48) * S, -(L.tier2W * 0.49 + 0.26 * S));
        animGroup.add(hFin);
    }
    finGeo.dispose();

    const stackGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 1.65 * S], [0.42 * S, 1.82 * S], [0.26 * S, 1.92 * S], [0, 1.92 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const stack = makeMesh(`terra_rear_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matMetal);
        stack.position.set(sx * 1.95 * S, tier2TopY - 0.10 * S, -(L.tier2W * 0.36));
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // 3. Main Tapered Spire Shaft (Watertight Lathe) + Vertical Buttress Ribs + Helical Conduit
    const shaftBaseY = tier2TopY - 0.06 * S;
    const evalShaftRadius = (t) => {
        const u = Math.max(0, Math.min(1, t));
        if (u < 0.35) {
            const k = u / 0.35;
            return L.rShaftBase * (1 - k) + L.rShaftWaist * k;
        }
        const k = (u - 0.35) / 0.65;
        return L.rShaftWaist * (1 - k) + L.rShaftTop * k;
    };

    const shaftProfile = [[0, 0]];
    const shaftSamples = 14;
    for (let i = 0; i <= shaftSamples; i++) {
        const t = i / shaftSamples;
        shaftProfile.push([evalShaftRadius(t), L.shaftH * t]);
    }
    shaftProfile.push([0, L.shaftH]);

    const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, lodSeg(16, 12)));
    const shaft = markNamedPart(makeMesh('terra_main_shaft', shaftGeo, matHull));
    shaft.position.set(0, shaftBaseY, 0);
    animGroup.add(shaft);
    shaftGeo.dispose();

    const ribGeo = makeRoundedBox(0.42 * S, L.shaftH * 0.90, 0.56 * S, 0.06 * S, 1, L.smooth, 0.52);
    for (const [ri, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, -Math.PI * 0.5]]) {
        const rRib = L.rShaftWaist * 0.98;
        const rib = makeMesh(`terra_shaft_buttress_rib_${ri}`, ribGeo, matFrame);
        rib.position.set(Math.sin(ang) * rRib, shaftBaseY + L.shaftH * 0.46, Math.cos(ang) * rRib);
        rib.rotation.y = ang;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const conduitGeo = wrapRibbonOnSurface(
        (_y, t) => evalShaftRadius(t) + 0.14 * S,
        shaftBaseY + 1.1 * S,
        shaftBaseY + L.shaftH - 0.9 * S,
        { turns: 1.75, samples: lodSeg(30, 18), thickness: 0.16 * S, width: 0.34 * S, embed: 0.03 * S }
    );
    const conduit = markNamedPart(makeMesh('terra_helical_conduit', conduitGeo, matBrass));
    animGroup.add(conduit);
    conduitGeo.dispose();

    // 4. Four Flying Buttress Stabilizer Struts Anchoring Shaft to Foundation Plinth
    const padGeo = makeRoundedBox(1.15 * S, 0.42 * S, 1.15 * S, 0.08 * S, 1, L.smooth);
    for (const [bi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
        const pad = makeMesh(`terra_buttress_pad_${bi}`, padGeo, matMetal);
        placeOnPlinth(pad, plinth, { xRatio: sx * 0.78, zRatio: sz * 0.78, margin: 0.30 * S, embed: 0.04 * S });
        animGroup.add(pad);

        const pA = [pad.position.x, pad.position.y + 0.12 * S, pad.position.z];
        const pB = [sx * (L.rShaftBase * 0.62), shaftBaseY + L.shaftH * 0.24, sz * (L.rShaftBase * 0.62)];
        makeStrutBetween(`terra_flying_buttress_${bi}`, pA, pB, [0.30 * S, 0.22 * S], matFrame, {
            embed: 0.08 * S, radialSeg: 8, parent: animGroup
        });
    }
    padGeo.dispose();

    // 5. Modular Ion-Collector Rings (structure knob: tierSegments 2..4)
    const nodeGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
    for (let ti = 0; ti < L.tierSegments; ti++) {
        const frac = 0.24 + (ti / Math.max(1, L.tierSegments - 1)) * 0.60;
        const ringY = shaftBaseY + L.shaftH * frac;
        const rInner = evalShaftRadius(frac) + 0.72 * S;
        const rOuter = rInner + (0.72 - ti * 0.06) * S;
        const rHalfH = (0.34 - ti * 0.025) * S;

        const ringProfile = [
            [rInner, -rHalfH * 0.7],
            [rOuter * 0.96, -rHalfH],
            [rOuter, -rHalfH * 0.35],
            [rOuter, rHalfH * 0.35],
            [rOuter * 0.96, rHalfH],
            [rInner, rHalfH * 0.7],
            [rInner, -rHalfH * 0.7]
        ];
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, lodSeg(20, 14)));
        const ringMesh = markNamedPart(makeMesh(`terra_collector_ring_${ti + 1}`, ringGeo, ti % 2 === 0 ? matMetal : matFrame));
        ringMesh.position.set(0, ringY, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();

        const rHub = evalShaftRadius(frac) * 0.88;
        const rRim = (rInner + rOuter) * 0.5;
        for (let si = 0; si < 4; si++) {
            const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            makeStrutBetween(
                `terra_ring_${ti + 1}_strut_${si + 1}`,
                [s * rHub, ringY - 0.55 * S, c * rHub],
                [s * rRim, ringY, c * rRim],
                [0.14 * S, 0.11 * S],
                matFrame,
                { embed: 0.06 * S, radialSeg: 6, parent: animGroup }
            );

            const emAng = si * Math.PI * 0.5;
            const emNode = makeMesh(`terra_ring_${ti + 1}_emitter_${si + 1}`, nodeGeo, matGlow, false);
            emNode.position.set(Math.sin(emAng) * (rOuter + 0.04 * S), ringY, Math.cos(emAng) * (rOuter + 0.04 * S));
            animGroup.add(emNode);
        }
    }
    nodeGeo.dispose();

    // 6. Upper Ion-Emitter Crown, Glass Containment & Plasma Core
    const crownBaseY = shaftBaseY + L.shaftH - 0.08 * S;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.15, 0],
        [L.rShaftTop * 1.52, 0.55 * S],
        [L.rShaftTop * 1.40, 1.05 * S],
        [L.rShaftTop * 0.95, 1.15 * S],
        [0, 1.15 * S]
    ], lodSeg(16, 12));
    const crownCollar = markNamedPart(makeMesh('terra_emitter_collar', collarGeo, matMetal));
    crownCollar.position.set(0, crownBaseY, 0);
    animGroup.add(crownCollar);
    collarGeo.dispose();

    const glassH = L.crownH * 0.58;
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 0.88, 0],
        [L.rShaftTop * 0.96, glassH * 0.5],
        [L.rShaftTop * 0.78, glassH],
        [0, glassH]
    ], lodSeg(14, 10));
    const glassChamber = markNamedPart(makeMesh('terra_containment_glass', glassGeo, matGlass, false));
    glassChamber.position.set(0, crownBaseY + 1.02 * S, 0);
    animGroup.add(glassChamber);
    glassGeo.dispose();

    const coreGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 0.42, 0.15 * S],
        [L.rShaftTop * 0.54, glassH * 0.50],
        [L.rShaftTop * 0.36, glassH * 0.88],
        [0, glassH * 0.94]
    ], lodSeg(12, 8));
    const plasmaCore = markNamedPart(makeMesh('terra_plasma_core', coreGeo, matGlow, false));
    plasmaCore.position.set(0, crownBaseY + 1.08 * S, 0);
    animGroup.add(plasmaCore);
    coreGeo.dispose();

    const crownCapY = crownBaseY + 1.02 * S + glassH - 0.06 * S;
    const crownCapGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 0.98, 0],
        [L.rShaftTop * 1.12, 0.36 * S],
        [L.rShaftTop * 0.55, 0.92 * S],
        [0, 0.96 * S]
    ], lodSeg(14, 10));
    const crownCap = markNamedPart(makeMesh('terra_emitter_cap', crownCapGeo, matFrame));
    crownCap.position.set(0, crownCapY, 0);
    animGroup.add(crownCap);
    crownCapGeo.dispose();

    // 3 Curved Magnetic Containment Prongs
    for (let pi = 0; pi < 3; pi++) {
        const ang = (pi * Math.PI * 2) / 3 + Math.PI / 6;
        const sA = Math.sin(ang);
        const cA = Math.cos(ang);
        const r0 = L.rShaftTop * 1.28;
        const r1 = L.rShaftTop * 1.65;
        const r2 = L.rShaftTop * 0.82;
        const prongPts = [
            [sA * r0, crownBaseY + 0.55 * S, cA * r0],
            [sA * r1, crownBaseY + L.crownH * 0.48, cA * r1],
            [sA * (r1 * 0.86), crownBaseY + L.crownH * 0.88, cA * (r1 * 0.86)],
            [sA * r2, crownCapY + 1.25 * S, cA * r2]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.24 * S, 0.22 * S, 0.16 * S, 0.08 * S], 12, 8);
        const prong = makeMesh(`terra_containment_prong_${pi + 1}`, prongGeo, matHull);
        animGroup.add(prong);
        prongGeo.dispose();
    }

    // Central Ion-Emitter Needle & Aviation Beacon
    const needleBaseY = crownCapY + 0.82 * S;
    const needleGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.24 * S, L.needleH * 0.45],
        [0.10 * S, L.needleH * 0.92],
        [0, L.needleH]
    ], lodSeg(10, 8));
    const needle = markNamedPart(makeMesh('terra_emitter_needle', needleGeo, matMetal));
    needle.position.set(0, needleBaseY, 0);
    animGroup.add(needle);
    needleGeo.dispose();

    const spireTipY = needleBaseY + L.needleH;
    const beaconGeo = new THREE.SphereGeometry(0.30 * S, 10, 8);
    const aviationBeacon = markNamedPart(makeMesh('terra_aviation_beacon', beaconGeo, matGlow, false));
    aviationBeacon.position.set(0, spireTipY + 0.14 * S, 0);
    animGroup.add(aviationBeacon);
    beaconGeo.dispose();

    // 7. Hero Asymmetry: Side Atmospheric Condenser Tank & Telemetry Mast (+X / -Z flank)
    const tankX = L.tier2W * 0.34;
    const tankZ = -L.tier2W * 0.12;
    const tankGeo = makeLatheProfile([
        [0, 0], [0.76 * S, 0], [0.84 * S, 0.35 * S], [0.84 * S, 3.85 * S], [0.68 * S, 4.35 * S], [0, 4.45 * S]
    ], lodSeg(14, 10));
    const condenserTank = markNamedPart(makeMesh('terra_asym_condenser_tank', tankGeo, matHull));
    condenserTank.position.set(tankX, tier2TopY - 0.08 * S, tankZ);
    animGroup.add(condenserTank);
    tankGeo.dispose();

    const tankBandGeo = makeLatheProfile([
        [0, 0], [0.90 * S, 0], [0.90 * S, 0.24 * S], [0, 0.24 * S]
    ], lodSeg(14, 10));
    for (const by of [1.2 * S, 2.9 * S]) {
        const tBand = makeMesh(`terra_condenser_band_${by > 2 * S ? 'top' : 'bot'}`, tankBandGeo, matBrass);
        tBand.position.set(tankX, tier2TopY + by, tankZ);
        animGroup.add(tBand);
    }
    tankBandGeo.dispose();

    makeStrutBetween(
        'terra_condenser_pipe_upper',
        [tankX - 0.55 * S, tier2TopY + 3.45 * S, tankZ],
        [L.rShaftBase * 0.65, shaftBaseY + 3.45 * S, tankZ * 0.45],
        0.18 * S,
        matMetal,
        { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
        'terra_condenser_pipe_lower',
        [tankX - 0.55 * S, tier2TopY + 1.55 * S, tankZ],
        [L.rShaftBase * 0.78, shaftBaseY + 1.55 * S, tankZ * 0.45],
        0.18 * S,
        matMetal,
        { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
    );

    const mastX = -L.tier2W * 0.34;
    const mastZ = L.tier2W * 0.28;
    const mastGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0], [0.16 * S, 4.8 * S], [0.09 * S, 6.2 * S], [0, 6.25 * S]
    ], 8);
    const telemetryMast = markNamedPart(makeMesh('terra_asym_telemetry_mast', mastGeo, matFrame));
    telemetryMast.position.set(mastX, tier2TopY - 0.08 * S, mastZ);
    animGroup.add(telemetryMast);
    mastGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.04 * S], [0.78 * S, 0.28 * S], [0.82 * S, 0.34 * S], [0.18 * S, 0.14 * S], [0, 0.12 * S]
    ], 12);
    const radarDish = makeMesh('terra_telemetry_dish', dishGeo, matMetal);
    radarDish.position.set(mastX - 0.16 * S, tier2TopY + 4.45 * S, mastZ + 0.18 * S);
    radarDish.rotation.set(0.65, -0.45, 0);
    animGroup.add(radarDish);
    dishGeo.dispose();

    const mastTipGeo = new THREE.SphereGeometry(0.16 * S, 8, 6);
    const mastBeacon = makeMesh('terra_telemetry_beacon', mastTipGeo, matGlow, false);
    mastBeacon.position.set(mastX, tier2TopY + 6.26 * S, mastZ);
    animGroup.add(mastBeacon);
    mastTipGeo.dispose();

    // 8. Optional Plinth Floodlights & Ground Cryo-Pods (structure knob: hasFloodlights)
    if (L.hasFloodlights) {
        const lampGeo = makeRoundedBox(0.56 * S, 0.92 * S, 0.56 * S, 0.08 * S, 1, L.smooth);
        const lensGeo = new THREE.SphereGeometry(0.22 * S, 8, 6);
        for (const [li, fx, fz] of [[1, -0.84, 0.84], [2, 0.84, 0.84], [3, -0.84, -0.84], [4, 0.84, -0.84]]) {
            const post = makeMesh(`terra_floodlight_post_${li}`, lampGeo, matFrame);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.24 * S, embed: 0.04 * S });
            animGroup.add(post);
            const lens = makeMesh(`terra_floodlight_lens_${li}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.52 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();

        const podGeo = makeLatheProfile([
            [0, 0], [0.46 * S, 0], [0.50 * S, 0.25 * S], [0.50 * S, 1.35 * S], [0.36 * S, 1.62 * S], [0, 1.68 * S]
        ], 10);
        for (const [ci, cx] of [[1, -0.52], [2, 0.52]]) {
            const cryoPod = makeMesh(`terra_plinth_cryo_pod_${ci}`, podGeo, matBrass);
            placeOnPlinth(cryoPod, plinth, { xRatio: cx, zRatio: -0.86, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(cryoPod);
        }
        podGeo.dispose();
    }

    // 9. Standard Sockets (Bounded-Autonomy Protocol, canonical SocketTag enum)
    addSocket('front_entry', animGroup, [0, plinthTopY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, spireTipY + 0.55 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, crownBaseY + 1.08 * S + glassH * 0.5, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });
    addSocket('port_a', animGroup, [tankX + 0.86 * S, tier2TopY + 1.6 * S, tankZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    // 10. Analytical Colliders (3 stepped boxes covering plinth, shaft, and crown)
    addCollider({
        name: 'col_spire_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.stepH + L.plinthH + L.tier2H) * 0.5, 0],
        halfExtents: [L.stepW * 0.5, (L.stepH + L.plinthH + L.tier2H) * 0.5, L.stepW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_spire_shaft',
        type: 'box',
        parentNode: animGroup,
        center: [0, shaftBaseY + L.shaftH * 0.5, 0],
        halfExtents: [L.rShaftBase * 1.45, L.shaftH * 0.5, L.rShaftBase * 1.45],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_spire_crown',
        type: 'box',
        parentNode: animGroup,
        center: [0, crownBaseY + (L.crownH + L.needleH) * 0.5, 0],
        halfExtents: [L.rShaftTop * 1.75, (L.crownH + L.needleH) * 0.5, L.rShaftTop * 1.75],
        layer: 'architecture'
    });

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