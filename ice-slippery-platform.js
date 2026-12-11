// Asset: ice_slippery_platform | Pack: platformer | OpenPoly3D V1.0 Recipe
// Modular 2m slippery ice platform with translucent glaze cap, faceted permafrost belly, icicles & hazard bollards.
// Top-center pivot (y = 0 walkable surface), flat x = ±1.0m mating faces, locked 2.000m grid span.

export const meta = {
    id: 'ice_slippery_platform',
    name: 'Ice Slippery Platform',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'slippery_surface', 'platformer_ledge', 'tiling_platform'],
    sceneTags: ['platformer', 'ice', 'slippery', 'platform', 'frost', 'glacier', 'modular', 'hazard'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_cyan', options: ['glacier_cyan', 'aurora_cobalt', 'frost_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        platformDepth: { type: 'number', group: 'proportion', default: 1.4, min: 1.0, max: 1.8, step: 0.2 },
        slabThickness: { type: 'number', group: 'proportion', default: 0.42, min: 0.30, max: 0.56, step: 0.06 },
        icicleTier: { type: 'select', group: 'structure', default: 'full', options: ['full', 'minimal', 'none'] },
        hasWarningPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Glacier Slip Deck',
            values: { colorway: 'glacier_cyan', accentColor: '', platformDepth: 1.4, slabThickness: 0.42, icicleTier: 'full', hasWarningPosts: true, nightMode: false }
        },
        compact_min: {
            label: 'Narrow Bare Ice',
            values: { colorway: 'glacier_cyan', accentColor: '', platformDepth: 1.0, slabThickness: 0.30, icicleTier: 'none', hasWarningPosts: false, nightMode: false }
        },
        grand_max: {
            label: 'Wide Aurora Glacier',
            values: { colorway: 'aurora_cobalt', accentColor: '', platformDepth: 1.8, slabThickness: 0.56, icicleTier: 'full', hasWarningPosts: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Frost Beacon',
            values: { colorway: 'aurora_cobalt', accentColor: '#00E5FF', platformDepth: 1.4, slabThickness: 0.48, icicleTier: 'full', hasWarningPosts: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Mint Ledge',
            values: { colorway: 'frost_mint', accentColor: '#7CE8FF', platformDepth: 1.2, slabThickness: 0.36, icicleTier: 'minimal', hasWarningPosts: false, nightMode: false }
        }
    },
    relatedAssets: ['spring_bounce_pad', 'crumbling_stone_bridge', 'moving_gear_platform', 'frost_spike_hazard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_cyan', 'aurora_cobalt', 'frost_mint'], 'glacier_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const platformDepth = clamp(options.platformDepth, 1.0, 1.8, 1.4);
    const slabThickness = clamp(options.slabThickness, 0.30, 0.56, 0.42);
    const icicleTier = pick(options.icicleTier, ['full', 'minimal', 'none'], 'full');
    const hasWarningPosts = options.hasWarningPosts !== undefined ? Boolean(options.hasWarningPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, platformDepth, slabThickness, icicleTier, hasWarningPosts, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_cyan: {
            iceCap: '#B8EEFF', iceCore: '#4DA6D9', snow: '#EEF6FC',
            rock: '#4E5D70', iron: '#3A4656', brass: '#D4A24C', glow: '#00E5FF'
        },
        aurora_cobalt: {
            iceCap: '#A6D8FF', iceCore: '#356CC4', snow: '#E6F1FC',
            rock: '#3E485C', iron: '#2F394B', brass: '#D9AE59', glow: '#4DF2FF'
        },
        frost_mint: {
            iceCap: '#C2FFF0', iceCore: '#45B8A6', snow: '#EFFAF7',
            rock: '#4B6164', iron: '#384D52', brass: '#CFA052', glow: '#66FFE0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        platW: 2.0,
        platD: platformDepth,
        slabH: slabThickness,
        iceTopH: slabThickness * 0.34,
        collarH: slabThickness * 0.24,
        bellyH: slabThickness * 0.48,
        postH: 0.46,
        postX: 0.78,
        postZ: -(platformDepth * 0.5 - 0.14),
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const matIceSurface = makeMat('mat_ice_surface', 'glass_clear', {
        color: pal.iceCap, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false, side: THREE.FrontSide,
        clearcoat: 0.92, clearcoatRoughness: 0.08, renderOrder: 2,
        aoMode: 'cool', aoYRange: [-L.slabH, 0]
    });
    const matIceCore = makeMat('mat_ice_core', 'primary_surface', {
        color: pal.iceCore, roughness: 0.18, metalness: 0.10,
        aoMode: 'cool', aoYRange: [-L.slabH, 0]
    });
    const matSnow = makeMat('mat_snow_drift', 'secondary_trim', {
        color: pal.snow, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'cool'
    });
    const matRock = makeMat('mat_permafrost_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'cool', aoYRange: [-L.slabH, 0]
    });
    const matIron = makeMat('mat_frost_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_frost_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTopDecal = makeCanvasDecal('mat_ice_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, 'rgba(255,255,255,0.42)');
        grad.addColorStop(0.5, 'rgba(210,248,255,0.16)');
        grad.addColorStop(1, 'rgba(255,255,255,0.38)');
        ctx.fillStyle = grad;
        ctx.fillRect(16, 16, w - 32, h - 32);

        ctx.strokeStyle = 'rgba(255,255,255,0.72)';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const x0 = 42 + i * 74;
            const y0 = 36 + (i % 2) * 32;
            ctx.beginPath();
            ctx.moveTo(x0, y0);
            ctx.lineTo(x0 + 54, y0 + 185);
            ctx.stroke();
        }

        ctx.strokeStyle = 'rgba(180,242,255,0.55)';
        ctx.lineWidth = 10;
        ctx.lineJoin = 'round';
        for (const cx of [w * 0.28, w * 0.5, w * 0.72]) {
            ctx.beginPath();
            ctx.moveTo(cx - 26, h * 0.36);
            ctx.lineTo(cx, h * 0.50);
            ctx.lineTo(cx - 26, h * 0.64);
            ctx.stroke();
        }
    }, { width: 512, height: 384, roughness: 0.10, metalness: 0.08, transparent: true, renderOrder: 3 });

    const matSignDecal = makeCanvasDecal('mat_slip_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B2A3B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFD24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(12, 12, w - 24, h - 24);

        ctx.fillStyle = '#FFD24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.76, h * 0.68);
        ctx.lineTo(w * 0.24, h * 0.68);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#1B2A3B';
        ctx.font = 'bold 78px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('!', w * 0.5, h * 0.53, w * 0.32);

        ctx.fillStyle = '#E8F7FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SLIPPERY ICE', w * 0.5, h * 0.84, w - 48);
    }, { width: 256, height: 192, roughness: 0.32, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_surface) matByName.mat_ice_surface.color.set(p.iceCap);
        if (matByName.mat_ice_core) matByName.mat_ice_core.color.set(p.iceCore);
        if (matByName.mat_snow_drift) matByName.mat_snow_drift.color.set(p.snow);
        if (matByName.mat_permafrost_rock) matByName.mat_permafrost_rock.color.set(p.rock);
        if (matByName.mat_frost_iron) matByName.mat_frost_iron.color.set(p.iron);
        if (matByName.mat_brass_rivet) matByName.mat_brass_rivet.color.set(p.brass);
        if (matByName.mat_frost_glow) {
            matByName.mat_frost_glow.color.set(g);
            setDayEmissive(matByName.mat_frost_glow, g, 0.28);
            setNightEmissive(matByName.mat_frost_glow, g, 1.45);
        }
    });

    // 1. Primary: 2.000m Flush-Mating Ice Glaze Cap + Opaque Glacial Core + Permafrost Belly
    const iceDeckGeo = makeRoundedBox(L.platW, L.iceTopH, L.platD, 0.022, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] });
    const iceDeckCap = markNamedPart(makeMesh('ice_deck_cap', iceDeckGeo, matIceSurface, false));
    iceDeckCap.position.set(0, -L.iceTopH * 0.5, 0);
    animGroup.add(iceDeckCap);

    const iceCoreGeo = makeRoundedBox(L.platW - 0.016, L.iceTopH - 0.016, L.platD - 0.036, 0.018, { segments: 2, smoothness: 2.4, flatAxes: ['x'] });
    const iceCore = markNamedPart(makeMesh('ice_inner_core', iceCoreGeo, matIceCore));
    iceCore.position.set(0, -L.iceTopH * 0.5 - 0.004, 0);
    animGroup.add(iceCore);

    mountSurfaceDecal('ice_top_glaze_decal', iceDeckCap, matTopDecal, [1.84, L.platD * 0.82], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const collarGeo = makeRoundedBox(L.platW, L.collarH, L.platD - 0.05, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const permafrostCollar = markNamedPart(makeMesh('permafrost_collar', collarGeo, matRock));
    permafrostCollar.position.set(0, -L.iceTopH - L.collarH * 0.5 + 0.010, 0);
    animGroup.add(permafrostCollar);

    const bellyGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeRoundedBox(1.86, L.bellyH, L.platD - 0.14, 0.042, { segments: 2, smoothness: 2.25, taper: 0.84, taperAnchor: 'top' })
    ));
    const permafrostBelly = markNamedPart(makeMesh('permafrost_belly', bellyGeo, matRock));
    permafrostBelly.position.set(0, -L.iceTopH - L.collarH - L.bellyH * 0.5 + 0.024, 0);
    animGroup.add(permafrostBelly);

    // 2. Secondary: Structural Underside Keel Ribs, Recessed Frost Rune Strips & Ice Facet Blocks
    const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24, L.bellyH * 0.85, L.platD - 0.24, 0.022, 1, 2.3)));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`permafrost_keel_rib_${tag}`, ribGeo, matRock));
        rib.position.set(sgn * 0.46, -L.slabH * 0.68, 0);
        animGroup.add(rib);

        const facet = makeMesh(`ice_under_facet_${tag}`, bakeConvexEdgeHighlight(makeFaceted(
            makeRoundedBox(0.32, L.collarH * 0.9, L.platD - 0.02, 0.016, 1, 2.2)
        )), matIceCore);
        facet.position.set(sgn * 0.58, -L.iceTopH - L.collarH * 0.42, 0);
        animGroup.add(facet);
    }
    ribGeo.dispose();

    const runeGeo = makeRoundedBox(1.56, 0.026, 0.036, 0.008, 1, 2.4);
    for (const zSgn of [-1, 1]) {
        const tag = zSgn > 0 ? 'f' : 'b';
        const rune = markNamedPart(makeMesh(`frost_rune_strip_${tag}`, runeGeo, matGlow, false));
        rune.position.set(0, -L.iceTopH * 0.52, zSgn * (L.platD * 0.5 - 0.016));
        animGroup.add(rune);
    }
    runeGeo.dispose();

    // 3. Tertiary: Heavy Frost-Iron Rim Clamps, 1.5x Brass Rivets & Chunky Vinyl Snow Drifts
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, L.iceTopH + L.collarH * 0.95, 0.064, 0.012, 1, 2.5));
    const rRivet = 0.018;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    let rivetIdx = 1;
    for (const zSgn of [-1, 1]) {
        for (const xSgn of [-1, 1]) {
            const tag = `${zSgn > 0 ? 'f' : 'b'}${xSgn > 0 ? 'l' : 'r'}`;
            const cx = xSgn * 0.54;
            const cz = zSgn * (L.platD * 0.5 - 0.012);
            const clampMesh = markNamedPart(makeMesh(`frost_clamp_${tag}`, clampGeo, matIron));
            clampMesh.position.set(cx, -(L.iceTopH + L.collarH * 0.45) * 0.52, cz);
            animGroup.add(clampMesh);

            for (const dy of [0.038, -0.048]) {
                const rivet = makeMesh(`clamp_rivet_${rivetIdx++}`, rivetGeo, matBrass);
                rivet.position.set(cx, -(L.iceTopH + L.collarH * 0.45) * 0.52 + dy, cz + zSgn * 0.028);
                animGroup.add(rivet);
            }
        }
    }
    clampGeo.dispose();
    rivetGeo.dispose();

    const snowPlacements = [
        [-0.74, L.platD * 0.5 - 0.07, 0.14, 0.055, 0.09],
        [0.18, L.platD * 0.5 - 0.06, 0.16, 0.048, 0.08],
        [-0.26, -(L.platD * 0.5 - 0.06), 0.17, 0.052, 0.085],
        [0.72, -(L.platD * 0.5 - 0.07), 0.13, 0.050, 0.085]
    ];
    for (let i = 0; i < snowPlacements.length; i++) {
        const [sx, sz, rx, ry, rz] = snowPlacements[i];
        const snowGeo = makeSmoothBlob(1.0, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.2, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 401 + i * 19 });
        const snow = makeMesh(`snow_drift_${i + 1}`, snowGeo, matSnow);
        snow.position.set(sx, ry * 0.28, sz);
        snow.rotation.y = (rand() - 0.5) * 0.25;
        animGroup.add(snow);
    }

    // 4. Structure Knob 1: Hanging Icicles & Side Crystal Spurs (icicleTier)
    if (icicleTier !== 'none') {
        const icicleSpecs = icicleTier === 'full'
            ? [
                [-0.80, L.platD * 0.42, 0.24, 0.044], [-0.42, L.platD * 0.44, 0.34, 0.052],
                [-0.08, L.platD * 0.43, 0.20, 0.038], [0.28, L.platD * 0.44, 0.30, 0.048],
                [0.74, L.platD * 0.42, 0.22, 0.042], [-0.76, -L.platD * 0.42, 0.26, 0.044],
                [-0.30, -L.platD * 0.44, 0.32, 0.050], [0.14, -L.platD * 0.43, 0.22, 0.040],
                [0.68, -L.platD * 0.42, 0.28, 0.046], [-0.22, 0.06, 0.36, 0.056],
                [0.24, -0.05, 0.33, 0.052], [0.02, 0.02, 0.27, 0.045]
            ]
            : [
                [-0.70, L.platD * 0.42, 0.22, 0.044], [0.04, L.platD * 0.43, 0.26, 0.048],
                [0.72, L.platD * 0.42, 0.20, 0.042], [-0.66, -L.platD * 0.42, 0.24, 0.044],
                [0.64, -L.platD * 0.42, 0.22, 0.042], [0.0, 0.0, 0.28, 0.050]
            ];

        for (let i = 0; i < icicleSpecs.length; i++) {
            const [ix, iz, len, rIcicle] = icicleSpecs[i];
            const icicleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -len], [rIcicle * 0.14, -len * 0.88], [rIcicle * 0.48, -len * 0.58],
                [rIcicle * 0.86, -len * 0.22], [rIcicle, 0], [0, 0]
            ], 6)));
            const icicle = makeMesh(`icicle_spike_${i + 1}`, icicleGeo, i % 2 === 0 ? matIceCore : matIceSurface, i % 2 === 0);
            const anchorY = Math.abs(iz) > L.platD * 0.3 ? -L.iceTopH - L.collarH * 0.55 : -L.slabH + 0.04;
            icicle.position.set(ix, anchorY, iz);
            icicle.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            animGroup.add(icicle);
        }

        if (icicleTier === 'full') {
            const spurSpecs = [
                [-0.78, L.platD * 0.45, 1, 0.16, 0.046],
                [0.78, L.platD * 0.45, 1, 0.15, 0.044],
                [-0.76, -L.platD * 0.45, -1, 0.15, 0.044],
                [0.76, -L.platD * 0.45, -1, 0.16, 0.046]
            ];
            for (let i = 0; i < spurSpecs.length; i++) {
                const [sx, sz, zDir, len, rSpur] = spurSpecs[i];
                const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                    [0, 0], [rSpur, 0], [rSpur * 0.78, len * 0.48], [rSpur * 0.24, len * 0.86], [0, len]
                ], 6)));
                const spur = makeMesh(`frost_crystal_spur_${i + 1}`, spurGeo, matIceCore);
                spur.position.set(sx, -L.iceTopH - L.collarH * 0.35, sz);
                spur.rotation.x = zDir * 1.18;
                spur.rotation.z = (sx > 0 ? -1 : 1) * 0.18;
                animGroup.add(spur);
            }
        }
    }

    // 5. Structure Knob 2: Rear Frost-Hazard Corner Bollards + Guard Chain (hasWarningPosts)
    const postColliderTargets = [];
    if (hasWarningPosts) {
        const rPost = 0.042;
        const postGeo = makeLatheProfile([
            [0, 0], [rPost * 1.48, 0], [rPost * 1.48, 0.036], [rPost * 1.05, 0.056],
            [rPost * 0.96, L.postH * 0.78], [rPost * 1.24, L.postH * 0.84],
            [rPost * 1.24, L.postH * 0.92], [rPost * 0.88, L.postH], [0, L.postH]
        ], 10);
        const capRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.032, 0.11, 0.008, 1, 2.4));
        const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(0.048, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bollardGroup = markNamedPart(makeGroup(`hazard_bollard_${tag}`));
            bollardGroup.position.set(sgn * L.postX, -0.012, L.postZ);
            animGroup.add(bollardGroup);
            postColliderTargets.push(bollardGroup);

            const postMesh = makeMesh(`bollard_post_${tag}`, postGeo, matIron);
            const capMesh = makeMesh(`bollard_collar_${tag}`, capRingGeo, matBrass);
            capMesh.position.set(0, L.postH * 0.86, 0);
            const beacon = makeMesh(`bollard_beacon_${tag}`, beaconGeo, matGlow, false);
            beacon.position.set(0, L.postH + 0.044, 0);
            bollardGroup.add(postMesh, capMesh, beacon);

            if (sgn < 0) {
                const signBoard = markNamedPart(makeMesh('slip_warning_sign', bakeConvexEdgeHighlight(
                    makeRoundedBox(0.24, 0.18, 0.026, 0.008, 1, 2.5)
                ), matIron));
                signBoard.position.set(0.12, L.postH * 0.56, 0.032);
                bollardGroup.add(signBoard);
                mountSurfaceDecal('slip_warning_decal', signBoard, matSignDecal, [0.21, 0.15], {
                    face: '+z', shape: 'rect', surfaceOffset: 0.004, parent: bollardGroup
                });
            }
        }
        postGeo.dispose();
        capRingGeo.dispose();
        beaconGeo.dispose();

        const chainPts = [
            [-L.postX + 0.02, L.postH * 0.72, L.postZ],
            [-L.postX * 0.45, L.postH * 0.58, L.postZ],
            [0, L.postH * 0.52, L.postZ],
            [L.postX * 0.45, L.postH * 0.58, L.postZ],
            [L.postX - 0.02, L.postH * 0.72, L.postZ]
        ];
        const chainGeo = makeTaperedTube(chainPts, 0.016, 16, 6, { profile: 'round' });
        const guardChain = markNamedPart(makeMesh('bollard_guard_chain', chainGeo, matBrass));
        animGroup.add(guardChain);
    }

    // 6. Standard Modular 2m Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_platform'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_platform'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_platform_deck', type: 'box', parentNode: animGroup,
        center: [0, -L.slabH * 0.5, 0],
        halfExtents: [L.platW * 0.5, L.slabH * 0.5, L.platD * 0.5],
        layer: 'terrain'
    });
    if (postColliderTargets.length > 0) {
        addAutoCollider(postColliderTargets, { name: 'col_hazard_bollards', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}