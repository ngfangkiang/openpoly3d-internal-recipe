// Asset: twisted_red_spiral_obelisk | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16D_world_landmark | Rig: static_diorama | Twin-helix crimson monolith with floating energy core
export const meta = {
    id: 'twisted_red_spiral_obelisk',
    name: 'Twisted Red Spiral Obelisk',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'energy_core'],
    sceneTags: ['landmark', 'monument', 'obelisk', 'spiral', 'monolith', 'scifi', 'space', 'crimson'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_obsidian', options: ['crimson_obsidian', 'blood_gold', 'void_magenta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.14, step: 0.02 },
        twistTurns: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.15, step: 0.15 },
        hasContainmentPylons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.94, max: 1.06, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Crimson Helix Monolith', values: { colorway: 'crimson_obsidian', accentColor: '', spireRatio: 1.0, twistTurns: 0.85, hasContainmentPylons: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Blood Gold Spire', values: { colorway: 'blood_gold', accentColor: '', spireRatio: 0.92, twistTurns: 0.55, hasContainmentPylons: false, nightMode: false, scale: 0.94 } },
        grand_max: { label: 'Grand Convergence Spire', values: { colorway: 'crimson_obsidian', accentColor: '', spireRatio: 1.14, twistTurns: 1.15, hasContainmentPylons: true, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Night Resonance Beacon', values: { colorway: 'crimson_obsidian', accentColor: '#FF3B6B', spireRatio: 1.04, twistTurns: 0.85, hasContainmentPylons: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unbound Void Helix', values: { colorway: 'void_magenta', accentColor: '#FF9E2C', spireRatio: 1.08, twistTurns: 1.0, hasContainmentPylons: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_containment_pylon', 'crimson_relay_beacon', 'exoplanet_research_rover', 'starport_landing_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_obsidian', 'blood_gold', 'void_magenta'], 'crimson_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.92, 1.14, 1.0);
    const twistTurns = clamp(options.twistTurns, 0.55, 1.15, 0.85);
    const hasContainmentPylons = options.hasContainmentPylons !== undefined ? Boolean(options.hasContainmentPylons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.94, 1.06, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, twistTurns, hasContainmentPylons, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_obsidian: { primary: '#A81E2B', dark: '#272B33', trim: '#B88746', glow: '#FF3B4E' },
        blood_gold: { primary: '#8C1722', dark: '#363230', trim: '#D4A24C', glow: '#FF9E2C' },
        void_magenta: { primary: '#7E1A42', dark: '#20242E', trim: '#9AA8B8', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stepW: 10.6 * S, stepH: 0.50 * S,
        plinthW: 9.2 * S, plinthH: 1.50 * S,
        tier2W: 6.6 * S, tier2H: 2.20 * S,
        collarW: 4.4 * S, collarH: 1.25 * S,
        spireBaseY: 5.15 * S,
        spireH: 22.8 * S * spireRatio,
        twistTurns,
        hasContainmentPylons
    });

    const spireTopY = L.spireBaseY + L.spireH;
    const coreY = L.spireBaseY + L.spireH * 0.86;

    const matCrimson = makeMat('mat_obelisk_crimson', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.06,
        microTexture: true, microKind: 'stone', normalScale: 0.55
    });
    const matObsidian = makeMat('mat_obelisk_obsidian', 'stone_mineral', {
        color: pal.dark, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.65
    });
    const matTrim = makeMat('mat_obelisk_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_obelisk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_obelisk_crimson) matByName.mat_obelisk_crimson.color.set(p.primary);
        if (matByName.mat_obelisk_obsidian) matByName.mat_obelisk_obsidian.color.set(p.dark);
        if (matByName.mat_obelisk_trim) matByName.mat_obelisk_trim.color.set(p.trim);
        if (matByName.mat_obelisk_glow) {
            matByName.mat_obelisk_glow.color.set(g);
            setDayEmissive(matByName.mat_obelisk_glow, g, 0.42);
            setNightEmissive(matByName.mat_obelisk_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Monumental Base & Ceremonial Front Stairs ----
    const baseStep = markNamedPart(makeMesh(
        'obelisk_base_step',
        makeRoundedBox(L.stepW, L.stepH, L.stepW, 0.10 * S, 1, 2.45),
        matObsidian
    ));
    baseStep.position.set(0, L.stepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthY = L.stepH + L.plinthH * 0.5 - 0.02 * S;
    const plinth = markNamedPart(makeMesh(
        'obelisk_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.15 * S, 2, 2.5, 0.96),
        matObsidian
    ));
    plinth.position.set(0, plinthY, 0);
    animGroup.add(plinth);

    const plinthTopY = L.stepH + L.plinthH - 0.02 * S;
    const plinthTrimCap = makeMesh(
        'obelisk_plinth_trim_cap',
        makeRoundedBox(L.plinthW - 0.30 * S, 0.22 * S, L.plinthW - 0.30 * S, 0.06 * S, 1, 2.5),
        matTrim
    );
    plinthTrimCap.position.set(0, plinthTopY + 0.08 * S, 0);
    animGroup.add(plinthTrimCap);

    const tier2Y = plinthTopY + L.tier2H * 0.5 + 0.14 * S;
    const tier2 = markNamedPart(makeMesh(
        'obelisk_plinth_tier2',
        makeRoundedBox(L.tier2W, L.tier2H, L.tier2W, 0.14 * S, 2, 2.5, 0.90),
        matCrimson
    ));
    tier2.position.set(0, tier2Y, 0);
    animGroup.add(tier2);

    const tier2TopY = plinthTopY + L.tier2H + 0.14 * S;
    const tier2Cornice = makeMesh(
        'obelisk_tier2_cornice',
        makeRoundedBox(L.tier2W * 0.96 + 0.32 * S, 0.30 * S, L.tier2W * 0.96 + 0.32 * S, 0.07 * S, 1, 2.5),
        matTrim
    );
    tier2Cornice.position.set(0, tier2TopY - 0.08 * S, 0);
    animGroup.add(tier2Cornice);

    for (let si = 0; si < 3; si++) {
        const sw = (3.4 - si * 0.42) * S;
        const sh = 0.48 * S;
        const sd = 0.72 * S;
        const stair = makeMesh(`obelisk_plinth_stair_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.06 * S, 1, 2.4), si === 1 ? matTrim : matObsidian);
        stair.position.set(0, L.stepH + sh * 0.5 + si * 0.46 * S - 0.02 * S, L.plinthW * 0.5 + 0.85 * S - si * 0.62 * S);
        animGroup.add(stair);
    }

    // Front (+Z) & Back (-Z) recessed portals + 512px glyph signage
    const entryPortal = markNamedPart(makeMesh(
        'obelisk_entry_portal',
        makeRecessedPanel(2.30 * S, 1.75 * S, 0.62 * S, 0.28 * S, 0.40 * S, 0.05 * S),
        matObsidian
    ));
    entryPortal.position.set(0, plinthTopY + 1.05 * S, L.tier2W * 0.5 + 0.06 * S);
    animGroup.add(entryPortal);

    const backAlcove = makeMesh(
        'obelisk_back_alcove',
        makeRecessedPanel(2.10 * S, 1.65 * S, 0.56 * S, 0.26 * S, 0.36 * S, 0.05 * S, { upAxis: '-z' }),
        matObsidian
    );
    backAlcove.position.set(0, plinthTopY + 1.05 * S, -(L.tier2W * 0.5 + 0.06 * S));
    animGroup.add(backAlcove);

    const matGlyphPlaque = makeCanvasDecal('mat_obelisk_glyph_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        for (let gi = 0; gi < 7; gi++) {
            const gx = 62 + gi * 64;
            ctx2d.beginPath();
            ctx2d.moveTo(gx, 46);
            ctx2d.lineTo(gx + 18, h * 0.5);
            ctx2d.lineTo(gx - 12, h - 46);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HELIX MONOLITH // SECTOR-09', w * 0.5, h - 24, w - 64);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true });

    mountSurfaceDecal('obelisk_plaque_sign', tier2, matGlyphPlaque, [2.50 * S, 0.72 * S], {
        face: '+z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });
    mountSurfaceDecal('obelisk_back_glyph_sign', tier2, matGlyphPlaque, [2.30 * S, 0.68 * S], {
        face: '-z', offsetUV: [0, 0.62 * S], surfaceOffset: 0.022 * S, parent: animGroup
    });

    // Corner pilasters, bollards, and root collar
    const rootCollarY = tier2TopY + L.collarH * 0.5 - 0.06 * S;
    const rootCollar = markNamedPart(makeMesh(
        'obelisk_root_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.16 * S, 2, 2.5, 0.82)),
        matObsidian
    ));
    rootCollar.position.set(0, rootCollarY, 0);
    animGroup.add(rootCollar);

    const rootRingGlow = makeMesh(
        'obelisk_root_ring_glow',
        makeRoundedBox(L.collarW * 0.92, 0.20 * S, L.collarW * 0.92, 0.05 * S, 1, 2.4),
        matGlow,
        false
    );
    rootRingGlow.position.set(0, tier2TopY + L.collarH * 0.62, 0);
    animGroup.add(rootRingGlow);

    const pilGeo = makeRoundedBox(0.56 * S, L.tier2H - 0.18 * S, 0.56 * S, 0.08 * S, 1, 2.5);
    const bolGeo = makeRoundedBox(0.44 * S, 0.90 * S, 0.44 * S, 0.06 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`obelisk_corner_pilaster_${tag}`, pilGeo, matObsidian);
            pil.position.set(sx * (L.tier2W * 0.46), tier2Y - 0.04 * S, sz * (L.tier2W * 0.46));
            animGroup.add(pil);

            const bol = makeMesh(`obelisk_plinth_bollard_${tag}`, bolGeo, matTrim);
            bol.position.set(sx * (L.plinthW * 0.43), plinthTopY + 0.46 * S, sz * (L.plinthW * 0.43));
            animGroup.add(bol);

            makeStrutBetween(
                `obelisk_buttress_strut_${tag}`,
                [sx * (L.tier2W * 0.44), tier2TopY - 0.25 * S, sz * (L.tier2W * 0.44)],
                [sx * (L.collarW * 0.36), rootCollarY + L.collarH * 0.32, sz * (L.collarW * 0.36)],
                [0.24 * S, 0.18 * S],
                matTrim,
                { embed: 0.10 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    pilGeo.dispose();
    bolGeo.dispose();

    // Macro asymmetric telemetry mast on rear-left (+X, -Z) tier2 shoulder
    const mastX = L.tier2W * 0.34;
    const mastZ = -L.tier2W * 0.34;
    const sensorMast = makeMesh('obelisk_asymmetric_sensor_mast', makeRoundedBox(0.24 * S, 3.60 * S, 0.24 * S, 0.05 * S, 1, 2.4, 0.65), matObsidian);
    sensorMast.position.set(mastX, tier2TopY + 1.65 * S, mastZ);
    animGroup.add(sensorMast);

    const sensorDish = makeMesh('obelisk_sensor_dish', makeRoundedBox(0.76 * S, 0.22 * S, 0.76 * S, 0.06 * S, 1, 2.5), matTrim);
    sensorDish.position.set(mastX, tier2TopY + 3.25 * S, mastZ);
    sensorDish.rotation.set(0.22, 0.45, -0.18);
    animGroup.add(sensorDish);

    const sensorBeacon = makeMesh('obelisk_sensor_beacon', new THREE.SphereGeometry(0.18 * S, 8, 6), matGlow, false);
    sensorBeacon.position.set(mastX, tier2TopY + 3.55 * S, mastZ);
    animGroup.add(sensorBeacon);

    // ---- 2. Twin Twisted Red Spiral Obelisk Strands (Hero Silhouette) ----
    const evalHelixOrbitR = (t) => {
        const swell = Math.sin(Math.min(1, t * 1.12) * Math.PI);
        return S * (0.94 + 0.68 * swell * (1 - 0.32 * t)) * (1 - 0.66 * t * t);
    };
    const evalStrandPoint = (strandIdx, t, radialOffset = 0, angularOffset = 0) => {
        const phase = strandIdx * Math.PI;
        const ang = phase + t * L.twistTurns * Math.PI * 2 + angularOffset;
        const r = Math.max(0.18 * S, evalHelixOrbitR(t) + radialOffset);
        const y = L.spireBaseY + t * L.spireH;
        return [Math.cos(ang) * r, y, Math.sin(ang) * r];
    };

    const monolithProfile = [
        [0.0, 1.0], [0.72, 0.68], [1.0, 0.0], [0.68, -0.76],
        [0.0, -1.0], [-0.68, -0.76], [-1.0, 0.0], [-0.72, 0.68]
    ];

    const strandMeshes = [];
    const sampleCount = 26;
    for (const [k, label] of [[0, 'a'], [1, 'b']]) {
        const pathPts = [];
        for (let i = 0; i <= sampleCount; i++) {
            pathPts.push(evalStrandPoint(k, i / sampleCount, 0));
        }

        const stations = [
            { t: 0.0, profile: monolithProfile, scaleX: 1.05 * S, scaleY: 0.78 * S, twistDeg: 0 },
            { t: 0.25, profile: monolithProfile, scaleX: 0.92 * S, scaleY: 0.68 * S, twistDeg: L.twistTurns * 90 },
            { t: 0.55, profile: monolithProfile, scaleX: 0.74 * S, scaleY: 0.56 * S, twistDeg: L.twistTurns * 198 },
            { t: 0.85, profile: monolithProfile, scaleX: 0.46 * S, scaleY: 0.36 * S, twistDeg: L.twistTurns * 306 },
            { t: 0.96, profile: monolithProfile, scaleX: 0.24 * S, scaleY: 0.20 * S, twistDeg: L.twistTurns * 345 },
            { t: 1.0, profile: monolithProfile, scaleX: 0.07 * S, scaleY: 0.07 * S, twistDeg: L.twistTurns * 360 }
        ];

        const strandGeo = bakeConvexEdgeHighlight(makeLoftSurface(pathPts, stations, {
            tubularSeg: 34, radialSeg: 8, normalHint: [1, 0, 0], smoothCapNormals: false
        }));
        const strandMesh = markNamedPart(makeMesh(`obelisk_helix_strand_${label}`, strandGeo, matCrimson));
        animGroup.add(strandMesh);
        strandMeshes.push(strandMesh);

        // Outer structural obsidian dorsal spine hugging each crimson strand
        const spinePts = [];
        const spineRadii = [];
        const veinPts = [];
        const veinRadii = [];
        for (let i = 0; i <= 24; i++) {
            const t = 0.04 + (i / 24) * 0.88;
            const secR = (1.0 - 0.65 * t) * 0.76 * S;
            spinePts.push(evalStrandPoint(k, t, secR * 0.86, 0.08));
            spineRadii.push(Math.max(0.08 * S, (0.24 - 0.14 * t) * S));
            veinPts.push(evalStrandPoint(k, t, secR * 0.96, -0.14));
            veinRadii.push(Math.max(0.05 * S, (0.12 - 0.06 * t) * S));
        }

        const spineGeo = makeTaperedTube(spinePts, spineRadii, 28, 6, { profile: 'd_trim', aspect: 1.35 });
        animGroup.add(markNamedPart(makeMesh(`obelisk_helix_spine_${label}`, spineGeo, matObsidian)));

        const veinGeo = makeTaperedTube(veinPts, veinRadii, 28, 6, { profile: 'ribbon', aspect: 1.65 });
        animGroup.add(markNamedPart(makeMesh(`obelisk_helix_vein_${label}`, veinGeo, matGlow, false)));

        // Faceted apex needle cap on each strand tip
        const tipPos = evalStrandPoint(k, 0.985, 0);
        const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.32 * S, 1.35 * S, 4)));
        const tipCap = makeMesh(`obelisk_apex_crown_${label}`, capGeo, matTrim);
        tipCap.position.set(tipPos[0], tipPos[1] + 0.45 * S, tipPos[2]);
        tipCap.rotation.y = k * Math.PI + Math.PI * 0.25;
        animGroup.add(tipCap);
        capGeo.dispose();
    }

    // Internal structural cross-bridges tying Strand A and Strand B across the spiral gap
    for (let bi = 0; bi < 6; bi++) {
        const t = 0.14 + bi * 0.125;
        const pA = evalStrandPoint(0, t, 0);
        const pB = evalStrandPoint(1, t, 0);
        const rBridge = (0.20 - bi * 0.018) * S;
        makeStrutBetween(`obelisk_cross_bridge_${bi + 1}`, pA, pB, [rBridge, rBridge], bi % 2 === 0 ? matObsidian : matTrim, {
            embed: 0.22 * S, radialSeg: 8, parent: animGroup
        });
    }

    // Sculpted crimson-brass glyph fins cantilevered along the spiral flanks
    const finGeo = makeRoundedBox(0.95 * S, 0.34 * S, 0.26 * S, 0.05 * S, 1, 2.4, 0.72);
    for (let fi = 0; fi < 8; fi++) {
        const strandIdx = fi % 2;
        const t = 0.16 + Math.floor(fi / 2) * 0.19 + strandIdx * 0.05;
        const p = evalStrandPoint(strandIdx, t, (0.72 - 0.35 * t) * S, 0);
        const ang = strandIdx * Math.PI + t * L.twistTurns * Math.PI * 2;
        const fin = makeMesh(`obelisk_rune_fin_${fi + 1}`, finGeo, fi % 3 === 0 ? matTrim : matCrimson);
        fin.position.set(p[0], p[1], p[2]);
        fin.rotation.set(0.18, -ang, 0.28);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- 3. Suspended Crimson Resonance Core (core_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.18 * S, bobHz: 0.55 }
    });

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.68 * S, 0)));
    crystalGeo.scale(0.85, 1.85, 0.85);
    const coreCrystal = markNamedPart(makeMesh('obelisk_core_crystal', crystalGeo, matGlow, false));
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(1.18 * S, 0.09 * S, 6, 20);
    const coreRing = makeMesh('obelisk_core_ring_inner', coreRingGeo, matTrim);
    coreRing.rotation.set(Math.PI * 0.32, 0, Math.PI * 0.16);
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    // ---- 4. Optional Perimeter Containment Pylons (structure knob) ----
    if (L.hasContainmentPylons) {
        const pylonBaseGeo = makeRoundedBox(0.92 * S, 0.72 * S, 0.92 * S, 0.08 * S, 1, 2.5);
        const pylonShaftGeo = makeRoundedBox(0.56 * S, 3.20 * S, 0.56 * S, 0.07 * S, 1, 2.5, 0.62);
        const emitterGeo = new THREE.OctahedronGeometry(0.26 * S, 0);

        for (const [pi, fx, fz] of [[1, -0.82, 0.82], [2, 0.82, 0.82], [3, -0.82, -0.82], [4, 0.82, -0.82]]) {
            const pBase = makeMesh(`obelisk_pylon_base_${pi}`, pylonBaseGeo, matObsidian);
            placeOnPlinth(pBase, plinth, { xRatio: fx, zRatio: fz, margin: 0.32 * S, embed: 0.05 * S });
            animGroup.add(pBase);

            const pShaft = makeMesh(`obelisk_pylon_shaft_${pi}`, pylonShaftGeo, matCrimson);
            pShaft.position.set(pBase.position.x, pBase.position.y + 1.85 * S, pBase.position.z);
            animGroup.add(pShaft);

            const pEmit = makeMesh(`obelisk_pylon_emitter_${pi}`, emitterGeo, matGlow, false);
            pEmit.position.set(pBase.position.x, pBase.position.y + 3.65 * S, pBase.position.z);
            animGroup.add(pEmit);

            makeStrutBetween(
                `obelisk_pylon_conduit_${pi}`,
                [pBase.position.x, pBase.position.y + 2.45 * S, pBase.position.z],
                [Math.sign(fx) * L.tier2W * 0.42, tier2TopY - 0.18 * S, Math.sign(fz) * L.tier2W * 0.42],
                [0.14 * S, 0.12 * S],
                matTrim,
                { embed: 0.12 * S, radialSeg: 8, parent: animGroup }
            );
        }
        pylonBaseGeo.dispose();
        pylonShaftGeo.dispose();
        emitterGeo.dispose();

        const haloGeo = new THREE.TorusGeometry(2.15 * S, 0.11 * S, 6, 24);
        haloGeo.rotateX(Math.PI * 0.5);
        for (const [hi, hy] of [[1, L.spireBaseY + L.spireH * 0.42], [2, L.spireBaseY + L.spireH * 0.74]]) {
            const halo = makeMesh(`obelisk_containment_halo_${hi}`, haloGeo, matTrim);
            halo.position.set(0, hy, 0);
            halo.scale.setScalar(hi === 1 ? 1.0 : 0.72);
            halo.userData.allowFloat = true;
            animGroup.add(halo);
        }
        haloGeo.dispose();
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, plinthTopY, L.tier2W * 0.5 + 0.65 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, spireTopY + 1.15 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail']
    });
    addSocket('core_slot', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addAutoCollider([baseStep, plinth, tier2, rootCollar], {
        name: 'col_obelisk_plinth', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider(strandMeshes, {
        name: 'col_obelisk_spire', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}