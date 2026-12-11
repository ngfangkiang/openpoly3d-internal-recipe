// Asset: steamed_baozi | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi dim sum baozi with spiral crown pleats in a woven bamboo steamer or glazed ceramic plate.

export const meta = {
    id: 'steamed_baozi',
    name: 'Steamed Baozi',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.28,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['baozi', 'dim_sum', 'steamed_bun', 'food', 'culinary', 'chinese_cuisine', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bunVariant: {
            type: 'select',
            group: 'style',
            default: 'classic_pork',
            options: ['classic_pork', 'char_siu', 'custard_gold', 'matcha_redbean']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasBambooSteamer: { type: 'boolean', group: 'structure', default: true },
        hasGarnishAndSauce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Pork Trio',
            values: {
                bunVariant: 'classic_pork',
                accentColor: '',
                bunCount: 3,
                hasBambooSteamer: true,
                hasGarnishAndSauce: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Single Jumbo Bao',
            values: {
                bunVariant: 'char_siu',
                accentColor: '',
                bunCount: 1,
                hasBambooSteamer: false,
                hasGarnishAndSauce: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Imperial Feast Quartet',
            values: {
                bunVariant: 'custard_gold',
                accentColor: '',
                bunCount: 4,
                hasBambooSteamer: true,
                hasGarnishAndSauce: true,
                nightMode: false,
                scale: 1.20
            }
        },
        night_or_state: {
            label: 'Night Market Steamer',
            values: {
                bunVariant: 'char_siu',
                accentColor: '#FF9E2C',
                bunCount: 3,
                hasBambooSteamer: true,
                hasGarnishAndSauce: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Matcha Tea Plate',
            values: {
                bunVariant: 'matcha_redbean',
                accentColor: '',
                bunCount: 2,
                hasBambooSteamer: false,
                hasGarnishAndSauce: true,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['bamboo_dimsum_steamer', 'pork_ramen_bowl', 'jasmine_tea_pot', 'golden_egg_tart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bunVariant = pick(
        options.bunVariant,
        ['classic_pork', 'char_siu', 'custard_gold', 'matcha_redbean'],
        'classic_pork'
    );
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunCount = clampInt(options.bunCount, 1, 4, 3);
    const hasBambooSteamer = options.hasBambooSteamer !== undefined ? Boolean(options.hasBambooSteamer) : true;
    const hasGarnishAndSauce = options.hasGarnishAndSauce !== undefined ? Boolean(options.hasGarnishAndSauce) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({
        bunVariant,
        accentColor,
        bunCount,
        hasBambooSteamer,
        hasGarnishAndSauce,
        nightMode,
        scale: S
    });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_pork: {
            dough: '#FFF6E5',
            filling: '#C93B4B',
            bamboo: '#C99A5B',
            bambooTrim: '#8A5B2F',
            ceramic: '#E8F0EB',
            ceramicTrim: '#2F6FD6',
            steamGlow: '#FF9E2C'
        },
        char_siu: {
            dough: '#FBF0DC',
            filling: '#A62C2B',
            bamboo: '#BC8A4E',
            bambooTrim: '#784C24',
            ceramic: '#F5EFE6',
            ceramicTrim: '#C93B4B',
            steamGlow: '#FF8A4C'
        },
        custard_gold: {
            dough: '#FFE8A3',
            filling: '#E68A00',
            bamboo: '#D2A76A',
            bambooTrim: '#966534',
            ceramic: '#F7F3E9',
            ceramicTrim: '#D4A24C',
            steamGlow: '#FFC145'
        },
        matcha_redbean: {
            dough: '#CBE3B5',
            filling: '#6B2737',
            bamboo: '#A98253',
            bambooTrim: '#6E4726',
            ceramic: '#EDF2EB',
            ceramicTrim: '#3B8C5A',
            steamGlow: '#A3E67A'
        }
    };
    const pal = PALETTES[bunVariant] || PALETTES.classic_pork;
    const accentHex = resolveHex(accentColor, pal.filling);
    const glowHex = resolveHex(accentColor, pal.steamGlow);

    const rVessel = 0.215 * S;
    const rInner = 0.190 * S;
    const steamerH = 0.106 * S;
    const plateH = 0.056 * S;
    const floorY = hasBambooSteamer ? 0.038 * S : 0.025 * S;
    const rimTopY = hasBambooSteamer ? steamerH : plateH;

    const bunRadiusMap = { 1: 0.116 * S, 2: 0.072 * S, 3: 0.068 * S, 4: 0.062 * S };
    const bunHeightMap = { 1: 0.132 * S, 2: 0.090 * S, 3: 0.085 * S, 4: 0.078 * S };
    const rBun = bunRadiusMap[bunCount] || 0.068 * S;
    const bunH = bunHeightMap[bunCount] || 0.085 * S;

    const L = strictLayout({
        S,
        rVessel,
        rInner,
        steamerH,
        plateH,
        floorY,
        rimTopY,
        rBun,
        bunH,
        rChopstick: 0.0068 * S,
        chopstickLen: 0.34 * S,
        pickupY: floorY + bunH * 0.55
    });

    const matDough = makeMat('mat_baozi_dough', 'organic_skin', {
        color: pal.dough,
        roughness: 0.56,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.78,
        aoTop: 1.02
    });
    const matFilling = makeMat('mat_baozi_filling', 'cloth_accent', {
        color: accentHex,
        roughness: 0.14,
        metalness: 0.06,
        clearcoat: 0.65,
        clearcoatRoughness: 0.12
    });
    const matBamboo = makeMat('mat_steamer_bamboo', 'wood_natural', {
        color: pal.bamboo,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'woven_basket',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBambooTrim = makeMat('mat_steamer_trim', 'secondary_trim', {
        color: pal.bambooTrim,
        roughness: 0.70,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matPaper = makeMat('mat_steamer_paper', 'cloth_accent', {
        color: '#F7F1E3',
        roughness: 0.88,
        metalness: 0.0
    });
    const matCeramic = makeMat('mat_plate_ceramic', 'primary_surface', {
        color: pal.ceramic,
        roughness: 0.18,
        metalness: 0.06,
        clearcoat: 0.68,
        clearcoatRoughness: 0.10
    });
    const matCeramicTrim = makeMat('mat_plate_trim', 'secondary_trim', {
        color: pal.ceramicTrim,
        roughness: 0.20,
        metalness: 0.08
    });
    const matChopstick = makeMat('mat_chopstick_wood', 'wood_natural', {
        color: '#5A3422',
        roughness: 0.34,
        metalness: 0.04,
        microKind: 'wood'
    });
    const matBrass = makeMat('mat_chopstick_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matScallion = makeMat('mat_garnish_scallion', 'organic_skin', {
        color: '#4AA844',
        roughness: 0.32,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matSteam = makeMat('mat_baozi_steam', 'emissive_core', {
        color: '#FFF9EE',
        roughness: 0.42,
        metalness: 0.0,
        transparent: true,
        opacity: nightMode ? 0.72 : 0.48,
        depthWrite: false,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const linerDecalMat = makeCanvasDecal('mat_liner_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(180, 146, 102, 0.48)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(145, 105, 62, 0.52)';
        for (let ring = 1; ring <= 3; ring++) {
            const rad = w * (0.12 * ring);
            const count = ring * 8;
            for (let i = 0; i < count; i++) {
                const a = (i / count) * Math.PI * 2;
                ctx.beginPath();
                ctx.arc(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 5.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { size: 256, clipCircle: true, roughness: 0.85, metalness: 0.0 });

    const plateDecalMat = makeCanvasDecal('mat_plate_motif_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.ceramicTrim;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.ceramicTrim;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(a) * w * 0.425, cy + Math.sin(a) * w * 0.425, 4, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.04 });

    const badgeDecalMat = makeCanvasDecal('mat_steamer_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B8292F';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF5D6';
        ctx.font = 'bold 92px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('包', w * 0.5, h * 0.46, w * 0.78);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillStyle = '#F2C96B';
        ctx.fillText('BAOZI', w * 0.5, h * 0.80, w * 0.78);
    }, { width: 256, height: 256, transparent: false, roughness: 0.62, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bunVariant] || PALETTES.classic_pork;
        const fillCol = rHex(applied.accentColor, p.filling);
        const glowCol = rHex(applied.accentColor, p.steamGlow);
        if (matByName.mat_baozi_dough) matByName.mat_baozi_dough.color.set(p.dough);
        if (matByName.mat_baozi_filling) matByName.mat_baozi_filling.color.set(fillCol);
        if (matByName.mat_steamer_bamboo) matByName.mat_steamer_bamboo.color.set(p.bamboo);
        if (matByName.mat_steamer_trim) matByName.mat_steamer_trim.color.set(p.bambooTrim);
        if (matByName.mat_plate_ceramic) matByName.mat_plate_ceramic.color.set(p.ceramic);
        if (matByName.mat_plate_trim) matByName.mat_plate_trim.color.set(p.ceramicTrim);
        if (matByName.mat_baozi_steam) {
            matByName.mat_baozi_steam.opacity = applied.nightMode ? 0.72 : 0.48;
            setDayEmissive(matByName.mat_baozi_steam, glowCol, 0.12);
            setNightEmissive(matByName.mat_baozi_steam, glowCol, 1.15);
        }
    });

    if (hasBambooSteamer) {
        const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rVessel * 0.94, 0],
            [L.rVessel, 0.012 * S],
            [L.rVessel, L.steamerH - 0.008 * S],
            [L.rVessel - 0.006 * S, L.steamerH],
            [L.rInner + 0.005 * S, L.steamerH],
            [L.rInner, L.steamerH - 0.008 * S],
            [L.rInner, 0.024 * S],
            [0, 0.024 * S]
        ], 28));
        animGroup.add(markNamedPart(makeMesh('steamer_bamboo_body', drumGeo, matBamboo)));
        drumGeo.dispose();

        for (const [idx, hoopY, hoopH] of [
            [1, 0.018 * S, 0.018 * S],
            [2, L.steamerH - 0.022 * S, 0.020 * S]
        ]) {
            const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [L.rVessel - 0.004 * S, hoopY],
                [L.rVessel + 0.009 * S, hoopY + 0.003 * S],
                [L.rVessel + 0.009 * S, hoopY + hoopH - 0.003 * S],
                [L.rVessel - 0.004 * S, hoopY + hoopH]
            ], 28));
            animGroup.add(makeMesh(`steamer_hoop_${idx}`, hoopGeo, matBambooTrim));
            hoopGeo.dispose();
        }

        const lashGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const lash = makeMesh(`steamer_rattan_lash_${i + 1}`, lashGeo, matBambooTrim);
            lash.position.set(
                Math.cos(ang) * (L.rVessel + 0.006 * S),
                L.steamerH - 0.012 * S,
                Math.sin(ang) * (L.rVessel + 0.006 * S)
            );
            lash.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(lash);
        }
        lashGeo.dispose();

        for (let i = -2; i <= 2; i++) {
            const zOff = i * 0.056 * S;
            const halfSpan = Math.sqrt(Math.max(0.0001, (L.rInner - 0.008 * S) ** 2 - zOff * zOff));
            const slatGeo = makeRoundedBox(halfSpan * 1.92, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.2);
            const slat = makeMesh(`steamer_bamboo_slat_${i + 3}`, slatGeo, matBambooTrim);
            slat.position.set(0, 0.027 * S, zOff);
            animGroup.add(slat);
            slatGeo.dispose();
        }

        const linerGeo = makeLatheProfile([
            [0, 0.032 * S],
            [L.rInner - 0.006 * S, 0.032 * S],
            [L.rInner - 0.005 * S, L.floorY],
            [0, L.floorY]
        ], 24);
        const linerMesh = markNamedPart(makeMesh('steamer_paper_liner', linerGeo, matPaper));
        animGroup.add(linerMesh);
        linerGeo.dispose();

        mountSurfaceDecal('steamer_liner_perforations', linerMesh, linerDecalMat, [L.rInner * 1.72, L.rInner * 1.72], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0025 * S
        });

        const plaqueGeo = makeRoundedBox(0.058 * S, 0.048 * S, 0.012 * S, 0.004 * S, 2, 2.3);
        const plaqueMesh = markNamedPart(makeMesh('steamer_front_badge', plaqueGeo, matBambooTrim));
        plaqueMesh.position.set(0, L.steamerH * 0.50, L.rVessel + 0.004 * S);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('steamer_badge_stamp', plaqueMesh, badgeDecalMat, [0.046 * S, 0.038 * S], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0035 * S
        });
    } else {
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rVessel * 0.56, 0],
            [L.rVessel * 0.62, 0.014 * S],
            [L.rVessel * 0.88, 0.032 * S],
            [L.rVessel, L.plateH - 0.005 * S],
            [L.rVessel - 0.008 * S, L.plateH],
            [L.rInner - 0.010 * S, L.floorY + 0.008 * S],
            [L.rInner * 0.78, L.floorY],
            [0, L.floorY]
        ], 32));
        const plateMesh = markNamedPart(makeMesh('ceramic_dimsum_plate', plateGeo, matCeramic));
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rVessel - 0.012 * S, L.plateH - 0.006 * S],
            [L.rVessel + 0.004 * S, L.plateH - 0.004 * S],
            [L.rVessel + 0.004 * S, L.plateH + 0.003 * S],
            [L.rVessel - 0.010 * S, L.plateH + 0.003 * S]
        ], 32));
        animGroup.add(markNamedPart(makeMesh('ceramic_plate_rim_band', rimBandGeo, matCeramicTrim)));
        rimBandGeo.dispose();

        mountSurfaceDecal('ceramic_plate_motif', plateMesh, plateDecalMat, [L.rInner * 1.44, L.rInner * 1.44], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0025 * S
        });
    }

    const bunLayouts = {
        1: [[0, 0]],
        2: [[-0.078 * S, 0.012 * S], [0.078 * S, -0.012 * S]],
        3: [
            [0, 0.084 * S],
            [-0.074 * S, -0.044 * S],
            [0.074 * S, -0.044 * S]
        ],
        4: [
            [-0.066 * S, 0.066 * S],
            [0.066 * S, 0.066 * S],
            [-0.066 * S, -0.066 * S],
            [0.066 * S, -0.066 * S]
        ]
    };
    const positions = bunLayouts[bunCount] || bunLayouts[3];
    const pleatCount = bunCount === 1 ? 10 : 8;

    const bunProfilePts = [
        [0, 0],
        [L.rBun * 0.74, 0],
        [L.rBun * 0.96, L.bunH * 0.16],
        [L.rBun * 1.00, L.bunH * 0.42],
        [L.rBun * 0.88, L.bunH * 0.72],
        [L.rBun * 0.56, L.bunH * 0.92],
        [L.rBun * 0.24, L.bunH * 0.98],
        [0, L.bunH * 0.90]
    ];
    const bunDomeGeo = makeLatheProfile(bunProfilePts, 24);
    const knotGeo = makeLatheProfile([
        [0, 0],
        [L.rBun * 0.25, 0.002 * S],
        [L.rBun * 0.20, L.bunH * 0.16],
        [L.rBun * 0.08, L.bunH * 0.19],
        [0, L.bunH * 0.13]
    ], 14);
    const fillingGeo = new THREE.SphereGeometry(L.rBun * 0.145, 12, 10);

    for (let bIdx = 0; bIdx < positions.length; bIdx++) {
        const [bx, bz] = positions[bIdx];
        const bunGroup = new THREE.Group();
        bunGroup.name = `baozi_bun_group_${bIdx + 1}`;
        bunGroup.position.set(bx, L.floorY - 0.004 * S, bz);
        bunGroup.rotation.set(
            (rand() - 0.5) * 0.07,
            rand() * Math.PI * 2,
            (rand() - 0.5) * 0.07
        );
        animGroup.add(bunGroup);

        if (!hasBambooSteamer) {
            const padGeo = makeRoundedBox(L.rBun * 1.48, 0.004 * S, L.rBun * 1.48, 0.002 * S, 1, 2.1);
            const padMesh = makeMesh(`baozi_parchment_pad_${bIdx + 1}`, padGeo, matPaper);
            padMesh.position.y = 0.003 * S;
            bunGroup.add(padMesh);
            padGeo.dispose();
        }

        const domeMesh = markNamedPart(makeMesh(`baozi_body_${bIdx + 1}`, bunDomeGeo, matDough));
        bunGroup.add(domeMesh);

        for (let p = 0; p < pleatCount; p++) {
            const baseAng = (p / pleatCount) * Math.PI * 2;
            const twist = 0.34;
            const pleatPts = [];
            for (let k = 0; k <= 4; k++) {
                const t = k / 4;
                const ang = baseAng + t * twist;
                const rad = L.rBun * (0.86 * (1 - t) + 0.14 * t);
                const py = L.bunH * (0.48 + 0.52 * Math.sin(t * Math.PI * 0.5));
                pleatPts.push([Math.cos(ang) * rad, py, Math.sin(ang) * rad]);
            }
            const pleatGeo = makeTaperedTube(
                pleatPts,
                [L.rBun * 0.06, L.rBun * 0.135, L.rBun * 0.155, L.rBun * 0.125, L.rBun * 0.055],
                8,
                6,
                { profile: 'round' }
            );
            bunGroup.add(makeMesh(`baozi_${bIdx + 1}_pleat_${p + 1}`, pleatGeo, matDough));
            pleatGeo.dispose();
        }

        const knotMesh = makeMesh(`baozi_crown_knot_${bIdx + 1}`, knotGeo, matDough);
        knotMesh.position.y = L.bunH * 0.84;
        bunGroup.add(knotMesh);

        const fillMesh = markNamedPart(makeMesh(`baozi_filling_glaze_${bIdx + 1}`, fillingGeo, matFilling));
        fillMesh.position.y = L.bunH * 0.99;
        fillMesh.scale.set(1.05, 0.58, 1.05);
        bunGroup.add(fillMesh);
    }
    bunDomeGeo.dispose();
    knotGeo.dispose();
    fillingGeo.dispose();

    if (hasGarnishAndSauce) {
        const chopZ = -L.rVessel * 0.78;
        const chopY = L.rimTopY + L.rChopstick * 0.62;
        for (const [ci, dz, yawOff] of [
            [1, -0.011 * S, 0.03],
            [2, 0.011 * S, -0.02]
        ]) {
            const pts = [
                [-L.chopstickLen * 0.50, 0, 0],
                [-L.chopstickLen * 0.15, 0, 0],
                [L.chopstickLen * 0.25, 0, 0],
                [L.chopstickLen * 0.50, 0, 0]
            ];
            const stickGeo = makeTaperedTube(
                pts,
                [L.rChopstick * 1.05, L.rChopstick * 0.92, L.rChopstick * 0.68, L.rChopstick * 0.44],
                10,
                8,
                { profile: 'round' }
            );
            const stick = markNamedPart(makeMesh(`garnish_chopstick_${ci}`, stickGeo, matChopstick));
            stick.position.set(0.015 * S, chopY, chopZ + dz);
            stick.rotation.y = 0.14 + yawOff;
            animGroup.add(stick);
            stickGeo.dispose();

            const capGeo = makeLatheProfile([
                [0, 0],
                [L.rChopstick * 1.12, 0],
                [L.rChopstick * 1.12, 0.026 * S],
                [0, 0.026 * S]
            ], 10);
            const cap = makeMesh(`garnish_chopstick_cap_${ci}`, capGeo, matBrass);
            const cAng = 0.14 + yawOff;
            cap.position.set(
                0.015 * S - Math.cos(cAng) * (L.chopstickLen * 0.50 - 0.024 * S),
                chopY,
                chopZ + dz + Math.sin(cAng) * (L.chopstickLen * 0.50 - 0.024 * S)
            );
            cap.rotation.set(0, cAng, Math.PI * 0.5);
            animGroup.add(cap);
            capGeo.dispose();
        }

        const scallionGeo = makeLatheProfile([
            [0.005 * S, 0],
            [0.012 * S, 0],
            [0.012 * S, 0.005 * S],
            [0.005 * S, 0.005 * S]
        ], 10);
        const garnishCoords = bunCount === 1
            ? [[0.128 * S, 0.042 * S], [0.118 * S, 0.072 * S], [-0.126 * S, 0.048 * S]]
            : [[0, 0.004 * S], [-0.016 * S, -0.012 * S], [0.018 * S, -0.008 * S]];
        for (let gi = 0; gi < garnishCoords.length; gi++) {
            const [gx, gz] = garnishCoords[gi];
            const ring = makeMesh(`garnish_scallion_${gi + 1}`, scallionGeo, matScallion);
            ring.position.set(gx, L.floorY - 0.001 * S, gz);
            ring.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            animGroup.add(ring);
        }
        scallionGeo.dispose();

        const steamPivot = mountPivotAtLocal('steam_pivot', animGroup, [0, L.floorY + L.bunH + 0.022 * S, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.65 }
        });
        for (const [si, sx, sz, hScale, phase] of [
            [1, 0.0, 0.010 * S, 1.0, 0.0],
            [2, -0.058 * S, -0.024 * S, 0.82, 2.1],
            [3, 0.056 * S, -0.020 * S, 0.88, 4.2]
        ]) {
            const wispPts = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                wispPts.push([
                    sx + Math.sin(t * Math.PI * 1.6 + phase) * 0.018 * S,
                    t * 0.115 * S * hScale,
                    sz + Math.cos(t * Math.PI * 1.4 + phase) * 0.014 * S
                ]);
            }
            const wispGeo = makeTaperedTube(
                wispPts,
                [0.004 * S, 0.011 * S, 0.015 * S, 0.013 * S, 0.009 * S, 0.003 * S],
                12,
                7,
                { profile: 'round' }
            );
            const wispMesh = markNamedPart(makeMesh(`baozi_steam_wisp_${si}`, wispGeo, matSteam, false));
            wispMesh.userData.allowFloat = true;
            steamPivot.add(wispMesh);
            wispGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.pickupY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_baozi_main',
        type: 'box',
        parentNode: animGroup,
        layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}