// Asset: argent_red_energy_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16D_world_landmark | Rig: static_diorama (optional beacon_core_pivot)
// Proportions: 28.8m Argent energy spire with stepped armored plinth, containment rings & plasma core

export const meta = {
    id: 'argent_red_energy_tower',
    name: 'Argent Red Energy Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 6.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'energy_reactor', 'night_beacon'],
    sceneTags: ['landmark', 'tower', 'reactor', 'scifi', 'energy', 'argent', 'space', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'argent_crimson', options: ['argent_crimson', 'obsidian_ember', 'titanium_scarlet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        tierSegments: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Argent Crimson Spire', values: { colorway: 'argent_crimson', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost Relay', values: { colorway: 'titanium_scarlet', accentColor: '', spireRatio: 0.9, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 } },
        grand_max: { label: 'Grand Argent Citadel', values: { colorway: 'argent_crimson', accentColor: '', spireRatio: 1.12, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Overcharge Night Core', values: { colorway: 'obsidian_ember', accentColor: '#FF2A3C', spireRatio: 1.02, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Minimal Spire', values: { colorway: 'obsidian_ember', accentColor: '#FF6A00', spireRatio: 1.06, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['argent_conduit_pylon', 'mars_reactor_coolant_tank', 'orbital_energy_capacitor', 'sector_r_security_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
        wrapRibbonOnSurface, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, mountPivotAtLocal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['argent_crimson', 'obsidian_ember', 'titanium_scarlet'], 'argent_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.92, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        argent_crimson: { hull: '#383E49', dark: '#21252D', trim: '#A6B2C0', copper: '#B86A44', glow: '#FF2438', glass: '#FF7A85' },
        obsidian_ember: { hull: '#262932', dark: '#17191F', trim: '#7D8796', copper: '#C47B46', glow: '#FF4818', glass: '#FF9870' },
        titanium_scarlet: { hull: '#687382', dark: '#2F3540', trim: '#C6D1DE', copper: '#B55E48', glow: '#FF1E42', glass: '#FF8A9A' }
    };
    const pal = PALETTES[colorway] || PALETTES.argent_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smooth = roleProfile.smoothness || 2.45;
    const bevSeg = Math.max(2, roleProfile.bevelSegments || 2);

    const L = strictLayout({
        S,
        stepW: 10.8 * S, stepH: 0.55 * S,
        plinthW: 9.6 * S, plinthH: 1.80 * S,
        tier2W: 7.2 * S, tier2H: 3.00 * S,
        shaftH: 17.5 * S * spireRatio,
        rCore: 0.88 * S, rGlass: 1.28 * S,
        pylonOffset: 2.35 * S, pylonTopOffset: 1.48 * S,
        capH: 5.2 * S * spireRatio,
        rOrb: 0.78 * S,
        tierSegments, hasFloodlights
    });

    const matHull = makeMat('mat_argent_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.48, metalness: 0.28, hdrMetalness: 0.55,
        microTexture: true, microKind: 'panel_lines', normalScale: 0.55, weathering: 'subtle'
    });
    const matDark = makeMat('mat_argent_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.45
    });
    const matTrim = makeMat('mat_argent_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.35
    });
    const matCopper = makeMat('mat_argent_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', normalScale: 0.32
    });
    const matGlass = makeMat('mat_argent_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_argent_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

    const matPlaque = makeCanvasDecal('mat_argent_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.copper;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(28, 28, 18, h - 56);
        ctx2d.fillRect(w - 46, 28, 18, h - 56);
        ctx2d.fillStyle = '#E8EDF5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ARGENT TOWER 01', w * 0.5, h * 0.38, w - 132);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('HIGH ENERGY CONDUIT // SECTOR-R', w * 0.5, h * 0.70, w - 132);
    }, {
        width: 512, height: 192,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_argent_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx2d.fillStyle = '#14171D';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.85, Math.PI * 2.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D8E0EA';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('940 TW', cx, cy + r * 0.48, r * 1.1);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.argent_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_argent_hull) matByName.mat_argent_hull.color.set(p.hull);
        if (matByName.mat_argent_dark) matByName.mat_argent_dark.color.set(p.dark);
        if (matByName.mat_argent_trim) matByName.mat_argent_trim.color.set(p.trim);
        if (matByName.mat_argent_copper) matByName.mat_argent_copper.color.set(p.copper);
        if (matByName.mat_argent_glass) matByName.mat_argent_glass.color.set(p.glass);
        if (matByName.mat_argent_core) {
            matByName.mat_argent_core.color.set(g);
            setDayEmissive(matByName.mat_argent_core, g, 0.72);
            setNightEmissive(matByName.mat_argent_core, g, 1.85);
        }
    });

    // 1. Stepped Armored Foundation & Reactor Plinth (all tiers stepped >= 0.02*S to prevent Z-fighting)
    const baseStep = markNamedPart(makeMesh(
        'tower_foundation_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.14 * S, bevSeg, smooth),
        matDark
    ));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthY0 = L.stepH - 0.04 * S;
    const plinth = markNamedPart(makeMesh(
        'tower_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.18 * S, bevSeg, smooth, 0.96)),
        matHull
    ));
    plinth.position.set(0, plinthY0 + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthTopY = plinthY0 + L.plinthH;
    const tier2 = markNamedPart(makeMesh(
        'tower_reactor_bunker',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.16 * S, bevSeg, smooth, 0.90)),
        matHull
    ));
    tier2.position.set(0, plinthTopY + L.tier2H * 0.5 - 0.04 * S, 0);
    animGroup.add(tier2);

    const tier2TopY = plinthTopY + L.tier2H - 0.04 * S;
    const tier2Cornice = markNamedPart(makeMesh(
        'tower_bunker_cornice',
        makeRoundedBox(L.tier2W * 0.95, 0.36 * S, L.tier2W * 0.95, 0.08 * S, 2, smooth),
        matTrim
    ));
    tier2Cornice.position.set(0, tier2TopY - 0.12 * S, 0);
    animGroup.add(tier2Cornice);

    // Front recessed entry vestibule (+Z) + 512px signage plaque
    const entryPortal = markNamedPart(makeMesh(
        'tower_entry_vestibule',
        makeRecessedPanel(2.55 * S, 2.10 * S, 0.72 * S, 0.32 * S, 0.44 * S, 0.06 * S, { face: '+z' }),
        matDark
    ));
    entryPortal.position.set(0, plinthTopY + 1.02 * S, L.tier2W * 0.5 + 0.04 * S);
    animGroup.add(entryPortal);

    const entryLintleGlow = makeMesh(
        'tower_entry_lintel_strip',
        makeRoundedBox(1.85 * S, 0.12 * S, 0.16 * S, 0.03 * S, 1, 2.4),
        matGlow,
        false
    );
    entryLintleGlow.position.set(0, plinthTopY + 1.98 * S, L.tier2W * 0.5 + 0.34 * S);
    animGroup.add(entryLintleGlow);

    mountSurfaceDecal('tower_front_plaque', tier2, matPlaque, [2.75 * S, 0.78 * S], {
        face: '+z', offsetUV: [0, 0.88 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Rear coolant manifold bay (-Z) + twin pipes + circular pressure gauge (Back-3/4 detail)
    const rearBay = markNamedPart(makeMesh(
        'tower_rear_coolant_bay',
        makeRecessedPanel(2.70 * S, 2.05 * S, 0.68 * S, 0.28 * S, 0.40 * S, 0.05 * S, { face: '-z' }),
        matDark
    ));
    rearBay.position.set(0, plinthTopY + 1.05 * S, -(L.tier2W * 0.5 + 0.04 * S));
    animGroup.add(rearBay);

    for (const sx of [-1, 1]) {
        const pipeGeo = makeTaperedTube([
            [sx * 0.72 * S, plinthTopY + 0.15 * S, -(L.tier2W * 0.5 + 0.22 * S)],
            [sx * 0.72 * S, plinthTopY + 1.45 * S, -(L.tier2W * 0.5 + 0.48 * S)],
            [sx * 0.56 * S, tier2TopY + 0.35 * S, -(L.tier2W * 0.40)]
        ], [0.22 * S, 0.20 * S, 0.18 * S], 10, 8);
        animGroup.add(makeMesh(`tower_rear_coolant_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matCopper));
        pipeGeo.dispose();
    }

    const gaugeDial = makeMesh(
        'tower_rear_gauge_bezel',
        makeLatheProfile([[0, 0], [0.46 * S, 0], [0.46 * S, 0.16 * S], [0.40 * S, 0.20 * S], [0, 0.20 * S]], 16),
        matTrim
    );
    gaugeDial.rotation.x = -Math.PI * 0.5;
    gaugeDial.position.set(0, plinthTopY + 1.18 * S, -(L.tier2W * 0.5 + 0.18 * S));
    animGroup.add(gaugeDial);
    mountSurfaceDecal('tower_rear_gauge_face', gaugeDial, matGauge, [0.72 * S, 0.72 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Corner armored pilasters & plinth bollards
    const pilGeo = makeRoundedBox(0.68 * S, L.tier2H - 0.18 * S, 0.68 * S, 0.09 * S, 2, smooth);
    const bolGeo = makeRoundedBox(0.46 * S, 0.96 * S, 0.46 * S, 0.07 * S, 1, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`tower_bunker_pilaster_${tag}`, pilGeo, matDark);
            pil.position.set(sx * L.tier2W * 0.46, plinthTopY + L.tier2H * 0.5 - 0.06 * S, sz * L.tier2W * 0.46);
            animGroup.add(pil);

            const bol = makeMesh(`tower_plinth_bollard_${tag}`, bolGeo, matTrim);
            bol.position.set(sx * L.plinthW * 0.44, plinthTopY + 0.44 * S, sz * L.plinthW * 0.44);
            animGroup.add(bol);
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    // 2. Central Argent Red Plasma Core & Translucent Containment Sleeve
    const shaftBaseY = tier2TopY - 0.06 * S;
    const shaftTopY = shaftBaseY + L.shaftH;
    const coreProfile = [
        [0, shaftBaseY],
        [L.rCore * 1.12, shaftBaseY],
        [L.rCore * 1.04, shaftBaseY + L.shaftH * 0.15],
        [L.rCore * 0.86, shaftBaseY + L.shaftH * 0.50],
        [L.rCore * 0.74, shaftBaseY + L.shaftH * 0.85],
        [L.rCore * 0.64, shaftTopY],
        [0, shaftTopY]
    ];
    const coreMesh = markNamedPart(makeMesh(
        'tower_argent_plasma_core',
        makeLatheProfile(coreProfile, lodSeg(16, 12)),
        matGlow,
        false
    ));
    animGroup.add(coreMesh);

    const glassProfile = [
        [0, shaftBaseY + 0.10 * S],
        [L.rGlass * 1.06, shaftBaseY + 0.10 * S],
        [L.rGlass * 0.96, shaftBaseY + L.shaftH * 0.50],
        [L.rGlass * 0.84, shaftTopY - 0.10 * S],
        [0, shaftTopY - 0.10 * S]
    ];
    const glassMesh = markNamedPart(makeMesh(
        'tower_containment_glass',
        makeLatheProfile(glassProfile, lodSeg(16, 12)),
        matGlass,
        false
    ));
    animGroup.add(glassMesh);

    // Helical copper energy conduit wrapping the tapered containment sleeve
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rGlass * (1.08 - 0.22 * t) + 0.08 * S,
        shaftBaseY + 1.0 * S,
        shaftTopY - 1.0 * S,
        { turns: 2.0, samples: 34, thickness: 0.13 * S, width: 0.30 * S, embed: 0.02 * S }
    );
    animGroup.add(markNamedPart(makeMesh('tower_helical_conduit', ribbonGeo, matCopper)));
    ribbonGeo.dispose();

    // 3. Four Massive Tapered Armored Exoskeleton Pylons + Structural Strut Bridges
    const shaftColNodes = [coreMesh];
    const pylonDirs = [
        { tag: 'fl', dx: 0.7071, dz: 0.7071, yaw: Math.PI * 0.25 },
        { tag: 'fr', dx: -0.7071, dz: 0.7071, yaw: -Math.PI * 0.25 },
        { tag: 'bl', dx: 0.7071, dz: -0.7071, yaw: Math.PI * 0.75 },
        { tag: 'br', dx: -0.7071, dz: -0.7071, yaw: -Math.PI * 0.75 }
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, L.shaftH + 0.65 * S, 1.18 * S, 0.12 * S, 2, smooth, 0.56));
    for (const p of pylonDirs) {
        const botX = p.dx * L.pylonOffset;
        const botZ = p.dz * L.pylonOffset;
        const topX = p.dx * L.pylonTopOffset;
        const topZ = p.dz * L.pylonTopOffset;

        const pylon = markNamedPart(makeMesh(`tower_exoskeleton_pylon_${p.tag}`, pylonGeo, matHull));
        pylon.position.set((botX + topX) * 0.5, shaftBaseY + L.shaftH * 0.5, (botZ + topZ) * 0.5);
        pylon.rotation.y = p.yaw;
        const leanAngle = Math.atan2(L.pylonOffset - L.pylonTopOffset, L.shaftH);
        pylon.rotation.x = -leanAngle * Math.cos(p.yaw);
        pylon.rotation.z = leanAngle * Math.sin(p.yaw);
        animGroup.add(pylon);
        shaftColNodes.push(pylon);

        // Lower flying buttress strut anchoring plinth to exoskeleton pylon
        makeStrutBetween(
            `tower_lower_buttress_${p.tag}`,
            [p.dx * (L.plinthW * 0.44), plinthTopY + 0.18 * S, p.dz * (L.plinthW * 0.44)],
            [botX * 0.94, shaftBaseY + 2.6 * S, botZ * 0.94],
            [0.34 * S, 0.24 * S],
            matDark,
            { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
        );

        // Mid & upper radial tie-struts bridging exoskeleton to containment rings
        for (const [ti, frac] of [[1, 0.34], [2, 0.72]]) {
            const ry = shaftBaseY + L.shaftH * frac;
            const rOut = L.pylonOffset + (L.pylonTopOffset - L.pylonOffset) * frac;
            makeStrutBetween(
                `tower_radial_strut_${p.tag}_${ti}`,
                [p.dx * rOut, ry, p.dz * rOut],
                [p.dx * (L.rGlass * 0.92), ry, p.dz * (L.rGlass * 0.92)],
                0.18 * S,
                matTrim,
                { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    pylonGeo.dispose();

    // 4. Parametric Armored Containment Rings (driven by `tierSegments` 3..5)
    const makeOctPts = (radius) => {
        const pts = [];
        for (let k = 0; k < 8; k++) {
            const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
        }
        return pts;
    };

    const slitGeo = makeRoundedBox(0.86 * S, 0.16 * S, 0.20 * S, 0.04 * S, 1, 2.4);
    for (let i = 1; i <= L.tierSegments; i++) {
        const t = i / (L.tierSegments + 1);
        const ry = shaftBaseY + L.shaftH * t;
        const rRingOuter = (2.85 - 0.85 * t) * S;
        const rRingInner = Math.max(L.rGlass * 0.86, rRingOuter - 0.82 * S);

        const ringGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(rRingOuter), 0.56 * S, 0.08 * S, {
            axis: 'y',
            bevelSegments: 2,
            holes: [makeOctPts(rRingInner)]
        }));
        const ring = markNamedPart(makeMesh(`tower_containment_ring_${i}`, ringGeo, matTrim));
        ring.position.set(0, ry, 0);
        animGroup.add(ring);
        ringGeo.dispose();

        // Localized front/back red energy vent slits on each containment ring
        for (const sz of [-1, 1]) {
            const slit = makeMesh(`tower_ring_vent_${i}_${sz > 0 ? 'f' : 'b'}`, slitGeo, matGlow, false);
            slit.position.set(0, ry, sz * (rRingOuter * 0.94));
            animGroup.add(slit);
        }
    }
    slitGeo.dispose();

    // 5. Upper Capacitor Crown, 4 Emitter Prongs & Zeroed `beacon_core_pivot`
    const crownColNodes = [];
    const crownCollar = markNamedPart(makeMesh(
        'tower_crown_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(3.45 * S, 0.92 * S, 3.45 * S, 0.14 * S, bevSeg, smooth, 0.88)),
        matDark
    ));
    crownCollar.position.set(0, shaftTopY + 0.35 * S, 0);
    animGroup.add(crownCollar);
    crownColNodes.push(crownCollar);

    const prongPts = [
        [0, 0],
        [0.82 * S, 0],
        [0.64 * S, L.capH * 0.52],
        [0.24 * S, L.capH],
        [-0.10 * S, L.capH * 0.92],
        [0.14 * S, L.capH * 0.45],
        [-0.12 * S, 0]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prongPts, 0.44 * S, 0.07 * S, { axis: 'z', bevelSegments: 2 }));
    for (let k = 0; k < 4; k++) {
        const ang = k * Math.PI * 0.5;
        const rBase = 1.38 * S;
        const prong = markNamedPart(makeMesh(`tower_crown_prong_${k + 1}`, prongGeo, matHull));
        prong.position.set(Math.cos(ang) * rBase, shaftTopY + 0.65 * S, Math.sin(ang) * rBase);
        prong.rotation.y = -ang;
        animGroup.add(prong);
        crownColNodes.push(prong);

        makeStrutBetween(
            `tower_crown_brace_${k + 1}`,
            [Math.cos(ang) * 1.48 * S, shaftTopY + 0.45 * S, Math.sin(ang) * 1.48 * S],
            [Math.cos(ang) * 1.82 * S, shaftTopY + L.capH * 0.42, Math.sin(ang) * 1.82 * S],
            0.16 * S,
            matCopper,
            { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
        );
    }
    prongGeo.dispose();

    // Rotating Argent Energy Core Orb at Crown Center (`beacon_core_pivot`, zeroed rest pose)
    const coreCenterY = shaftTopY + L.capH * 0.52;
    const beaconCorePivot = mountPivotAtLocal('beacon_core_pivot', animGroup, [0, coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
    const orbMesh = markNamedPart(makeMesh('tower_crown_energy_orb', orbGeo, matGlow, false));
    beaconCorePivot.add(orbMesh);
    orbGeo.dispose();

    const gyroGeo = makeBeveledExtrude(makeOctPts(L.rOrb * 1.48), 0.18 * S, 0.04 * S, {
        axis: 'y', bevelSegments: 1, holes: [makeOctPts(L.rOrb * 1.24)]
    });
    const gyroRing = markNamedPart(makeMesh('tower_crown_gyro_ring', gyroGeo, matCopper));
    beaconCorePivot.add(gyroRing);
    gyroGeo.dispose();

    // Apex lightning/energy needle & aviation beacon
    const apexY = shaftTopY + L.capH;
    const needleGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.24 * S, 0.65 * S],
        [0.10 * S, 1.55 * S],
        [0.04 * S, 2.05 * S],
        [0, 2.05 * S]
    ], 12);
    const needle = markNamedPart(makeMesh('tower_apex_emitter_needle', needleGeo, matTrim));
    needle.position.set(0, shaftTopY + L.capH * 0.68, 0);
    animGroup.add(needle);
    crownColNodes.push(needle);
    needleGeo.dispose();

    const apexBeacon = makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(0.24 * S, 10, 8), matGlow, false);
    apexBeacon.position.set(0, apexY + 0.42 * S, 0);
    animGroup.add(apexBeacon);

    // 6. Hero Asymmetry: Side High-Voltage Telemetry Conduit Mast (+X side of plinth/bunker)
    const mastX = L.tier2W * 0.5 + 0.95 * S;
    const mastBase = markNamedPart(makeMesh(
        'tower_side_transformer_base',
        makeRoundedBox(1.35 * S, 1.45 * S, 1.65 * S, 0.12 * S, 2, smooth),
        matDark
    ));
    mastBase.position.set(mastX, plinthTopY + 0.70 * S, -0.35 * S);
    animGroup.add(mastBase);

    const mastPole = makeMesh(
        'tower_side_telemetry_mast',
        makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 5.2 * S], [0.10 * S, 6.4 * S], [0, 6.4 * S]], 10),
        matTrim
    );
    mastPole.position.set(mastX + 0.18 * S, plinthTopY + 1.35 * S, -0.35 * S);
    animGroup.add(mastPole);

    const mastPod = makeMesh(
        'tower_side_capacitor_pod',
        makeRoundedBox(0.86 * S, 1.15 * S, 0.96 * S, 0.10 * S, 2, smooth),
        matCopper
    );
    mastPod.position.set(mastX + 0.18 * S, plinthTopY + 4.35 * S, -0.35 * S);
    animGroup.add(mastPod);

    makeStrutBetween(
        'tower_side_mast_bridge',
        [L.tier2W * 0.42, tier2TopY - 0.45 * S, -0.35 * S],
        [mastX + 0.18 * S, plinthTopY + 4.25 * S, -0.35 * S],
        0.16 * S,
        matDark,
        { embed: 0.08 * S, radialSeg: 8, parent: animGroup }
    );

    const mastBeacon = makeMesh('tower_side_mast_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matGlow, false);
    mastBeacon.position.set(mastX + 0.18 * S, plinthTopY + 7.82 * S, -0.35 * S);
    animGroup.add(mastBeacon);

    // 7. Optional Perimeter Floodlights seated strictly on plinth via `placeOnPlinth`
    if (L.hasFloodlights) {
        const lampGeo = makeRoundedBox(0.58 * S, 0.92 * S, 0.58 * S, 0.08 * S, 1, smooth);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        for (const [tag, fx, fz] of [
            ['fl', 0.84, 0.84],
            ['fr', -0.84, 0.84],
            ['bl', 0.84, -0.84],
            ['br', -0.84, -0.84]
        ]) {
            const post = makeMesh(`tower_floodlight_post_${tag}`, lampGeo, matDark);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.05 * S });
            animGroup.add(post);

            const lens = makeMesh(`tower_floodlight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.54 * S, post.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose();
        lensGeo.dispose();
    }

    // 8. Mandatory Landmark Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, apexY + 0.72 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    addSocket('vfx_emitter', beaconCorePivot, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([baseStep, plinth, tier2, mastBase], { name: 'col_tower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(shaftColNodes, { name: 'col_tower_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(crownColNodes, { name: 'col_tower_crown', type: 'box', parentNode: animGroup, layer: 'architecture' });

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