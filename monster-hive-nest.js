// Asset: monster_hive_nest | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bio-organic monster hive nest with porous implicit spire, ribbed chitin buttresses,
// recessed entrance maw, bioluminescent egg clusters, and asymmetric spore chimney.

export const meta = {
    id: 'monster_hive_nest',
    name: 'Monster Hive Nest',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.6,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['organic_lair', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['monster', 'hive', 'nest', 'alien', 'organic', 'lair', 'eggs', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'chitin_amber',
            options: ['chitin_amber', 'abyssal_violet', 'venom_moss']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        hiveHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.8, max: 4.6, step: 0.3 },
        eggClusterDensity: {
            type: 'select',
            group: 'structure',
            default: 'standard',
            options: ['sparse', 'standard', 'swarming']
        },
        hasSporeChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amber Chitin Hive',
            values: {
                colorway: 'chitin_amber',
                accentColor: '',
                hiveHeight: 3.6,
                eggClusterDensity: 'standard',
                hasSporeChimney: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Young Brood Mound',
            values: {
                colorway: 'venom_moss',
                accentColor: '',
                hiveHeight: 2.8,
                eggClusterDensity: 'sparse',
                hasSporeChimney: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Queen Citadel Hive',
            values: {
                colorway: 'abyssal_violet',
                accentColor: '',
                hiveHeight: 4.6,
                eggClusterDensity: 'swarming',
                hasSporeChimney: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Bioluminescent Swarm',
            values: {
                colorway: 'abyssal_violet',
                accentColor: '#00E5FF',
                hiveHeight: 3.6,
                eggClusterDensity: 'swarming',
                hasSporeChimney: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Tall Spore Spire',
            values: {
                colorway: 'venom_moss',
                accentColor: '#FF9E2C',
                hiveHeight: 4.0,
                eggClusterDensity: 'sparse',
                hasSporeChimney: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'alien_brood_egg_pod',
        'alien_spore_vent_cluster',
        'chitin_crawler_guardian',
        'bioluminescent_fungal_arch'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chitin_amber', 'abyssal_violet', 'venom_moss'], 'chitin_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hiveHeight = clamp(options.hiveHeight, 2.8, 4.6, 3.6);
    const eggClusterDensity = pick(options.eggClusterDensity, ['sparse', 'standard', 'swarming'], 'standard');
    const hasSporeChimney = options.hasSporeChimney !== undefined ? Boolean(options.hasSporeChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        hiveHeight,
        eggClusterDensity,
        hasSporeChimney,
        nightMode,
        scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'nature_structure',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        chitin_amber: {
            soil: '#4B444E',
            chitin: '#7A5448',
            carapace: '#473038',
            membrane: '#9E6254',
            claw: '#2F262C',
            resin: '#D98B38',
            glow: '#FF9E2C'
        },
        abyssal_violet: {
            soil: '#3E4254',
            chitin: '#5E4B78',
            carapace: '#342A4A',
            membrane: '#825E96',
            claw: '#242234',
            resin: '#68B8E8',
            glow: '#00E5FF'
        },
        venom_moss: {
            soil: '#464E44',
            chitin: '#546E4E',
            carapace: '#314434',
            membrane: '#7A8C56',
            claw: '#28302A',
            resin: '#B4D64A',
            glow: '#A6FF3B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chitin_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const eggCount = eggClusterDensity === 'sparse' ? 3 : eggClusterDensity === 'swarming' ? 9 : 6;
    const L = strictLayout({
        S,
        plinthH: 0.28 * S,
        rPlinth: 2.35 * S,
        spireH: hiveHeight * S,
        rSpireBase: 1.48 * S,
        rSpireMid: 1.06 * S,
        rSpireTop: 0.56 * S,
        rCrown: 0.52 * S,
        crownH: 0.44 * S,
        entryW: 0.88 * S,
        entryH: 1.18 * S,
        entryZ: 1.18 * S,
        rChimney: 0.36 * S,
        chimneyH: Math.max(1.55, hiveHeight * 0.54) * S,
        chimneyX: -1.28 * S,
        chimneyZ: -0.78 * S,
        rEgg: 0.20 * S,
        eggH: 0.46 * S,
        eggCount
    });

    const matSoil = makeMat('mat_hive_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matChitin = makeMat('mat_hive_chitin', 'primary_surface', {
        color: pal.chitin,
        roughness: 0.62,
        metalness: 0.06,
        microKind: 'scales',
        weathering: 'subtle'
    });
    const matCarapace = makeMat('mat_hive_carapace', 'secondary_trim', {
        color: pal.carapace,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'horn_bone'
    });
    const matMembrane = makeMat('mat_hive_membrane', 'organic_skin', {
        color: pal.membrane,
        roughness: 0.48,
        metalness: 0.04,
        microKind: 'hide_wrinkle'
    });
    const matCavern = makeMat('mat_hive_cavern', 'stone_mineral', {
        color: '#1C1720',
        roughness: 0.92,
        metalness: 0.0
    });
    const matClaw = makeMat('mat_hive_claw', 'metal_hardware', {
        color: pal.claw,
        roughness: 0.28,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matResin = makeMat('mat_hive_resin', 'glass_clear', {
        color: pal.resin,
        roughness: 0.14,
        metalness: 0.10
    });
    const matGlow = makeMat('mat_hive_egg_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.80, 1.20] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chitin_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hive_soil) matByName.mat_hive_soil.color.set(p.soil);
        if (matByName.mat_hive_chitin) matByName.mat_hive_chitin.color.set(p.chitin);
        if (matByName.mat_hive_carapace) matByName.mat_hive_carapace.color.set(p.carapace);
        if (matByName.mat_hive_membrane) matByName.mat_hive_membrane.color.set(p.membrane);
        if (matByName.mat_hive_claw) matByName.mat_hive_claw.color.set(p.claw);
        if (matByName.mat_hive_resin) matByName.mat_hive_resin.color.set(p.resin);
        if (matByName.mat_hive_egg_glow) {
            matByName.mat_hive_egg_glow.color.set(g);
            setDayEmissive(matByName.mat_hive_egg_glow, g, 0.30);
            setNightEmissive(matByName.mat_hive_egg_glow, g, 1.55);
        }
    });

    // 1. Grounded organic earth plinth & perimeter rocks
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.92, L.plinthH * 0.92],
        [L.rPlinth * 0.78, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(20, 12));
    const plinthMesh = markNamedPart(makeMesh('hive_plinth', plinthGeo, matSoil));
    animGroup.add(plinthMesh);

    const rockGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.15 });
    const rockAngles = [0.68, 2.25, 3.72, 5.42];
    for (let i = 0; i < rockAngles.length; i++) {
        const ang = rockAngles[i];
        const dist = L.rPlinth * 0.76;
        const rk = makeMesh(`hive_plinth_rock_${i + 1}`, rockGeo, matSoil);
        rk.position.set(Math.cos(ang) * dist, L.plinthH * 0.72, Math.sin(ang) * dist);
        rk.rotation.set((rand() - 0.5) * 0.14, ang + 0.4, (rand() - 0.5) * 0.14);
        animGroup.add(rk);
    }
    rockGeo.dispose();

    // 2. Primary sculpted porous organic hive spire (implicit metaball mound + carved entry maw)
    const baseY = L.plinthH - 0.04 * S;
    const spirePrims = [
        { op: 'add', pos: [0, baseY + L.spireH * 0.18, -0.05 * S], r: L.rSpireBase * 0.96 },
        { op: 'add', pos: [-0.36 * S, baseY + L.spireH * 0.24, -0.28 * S], r: L.rSpireBase * 0.68 },
        { op: 'add', pos: [0.42 * S, baseY + L.spireH * 0.22, -0.22 * S], r: L.rSpireBase * 0.64 },
        { op: 'add', pos: [0, baseY + L.spireH * 0.48, -0.08 * S], r: L.rSpireMid * 0.96 },
        { op: 'add', pos: [0.16 * S, baseY + L.spireH * 0.72, -0.10 * S], r: L.rSpireTop * 1.18 },
        { op: 'add', pos: [-0.08 * S, baseY + L.spireH * 0.88, -0.04 * S], r: L.rSpireTop * 0.92 },
        { op: 'sub', pos: [0, baseY + L.entryH * 0.48, L.entryZ + 0.18 * S], r: L.entryW * 0.62 },
        { op: 'sub', pos: [0, baseY + L.entryH * 0.34, L.entryZ - 0.14 * S], r: L.entryW * 0.52 },
        { op: 'sub', pos: [L.rSpireMid * 0.92, baseY + L.spireH * 0.46, 0.24 * S], r: 0.32 * S },
        { op: 'sub', pos: [-L.rSpireMid * 0.88, baseY + L.spireH * 0.54, -0.32 * S], r: 0.30 * S }
    ];
    const spireGeo = makeImplicitBlob(spirePrims, {
        resolution: lodSeg(22, 16),
        blend: 0.32 * S,
        noiseAmp: 0.026 * S,
        noiseFreq: 2.2,
        creaseAO: 0.26
    });
    const spireMesh = markNamedPart(makeMesh('hive_main_spire', spireGeo, matChitin));
    animGroup.add(spireMesh);

    // 3. Recessed entrance cavern backdrop, resin threshold pool, framed maw arch & fangs
    const cavernGeo = makeSmoothBlob(L.entryW * 0.52, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.55 });
    const cavernMesh = markNamedPart(makeMesh('hive_cavern_interior', cavernGeo, matCavern));
    cavernMesh.position.set(0, baseY + L.entryH * 0.44, L.entryZ - 0.34 * S);
    animGroup.add(cavernMesh);

    const resinPoolGeo = makeLatheProfile([
        [0, 0],
        [L.entryW * 0.68, 0],
        [L.entryW * 0.64, 0.05 * S],
        [0, 0.06 * S]
    ], lodSeg(14, 10));
    const resinPool = markNamedPart(makeMesh('hive_resin_pool', resinPoolGeo, matResin));
    resinPool.position.set(0, L.plinthH - 0.01 * S, L.entryZ + 0.12 * S);
    animGroup.add(resinPool);

    const archPts = [];
    for (let k = 0; k <= 8; k++) {
        const a = Math.PI * (k / 8);
        archPts.push([
            Math.cos(a) * L.entryW * 0.66,
            baseY + Math.sin(a) * L.entryH * 0.92 + 0.04 * S,
            L.entryZ + Math.sin(a) * 0.14 * S
        ]);
    }
    const entryArchGeo = makeTaperedTube(archPts, [0.16 * S, 0.19 * S, 0.22 * S, 0.19 * S, 0.16 * S], lodSeg(14, 10), 8, {
        profile: 'd_trim',
        normalHint: [0, 0, 1]
    });
    const entryArch = markNamedPart(makeMesh('hive_entry_arch', entryArchGeo, matCarapace));
    animGroup.add(entryArch);

    const fangGeo = makeLatheProfile([
        [0, 0],
        [0.08 * S, 0.02 * S],
        [0.055 * S, 0.20 * S],
        [0.018 * S, 0.36 * S],
        [0, 0.42 * S]
    ], 8);
    const fangDefs = [
        [-0.44 * S, baseY + L.entryH * 0.78, L.entryZ + 0.18 * S, 0.55, 0, -0.42],
        [0.44 * S, baseY + L.entryH * 0.78, L.entryZ + 0.18 * S, 0.55, 0, 0.42],
        [-0.22 * S, baseY + L.entryH * 0.96, L.entryZ + 0.22 * S, 2.55, 0, -0.18],
        [0.22 * S, baseY + L.entryH * 0.96, L.entryZ + 0.22 * S, 2.55, 0, 0.18]
    ];
    for (let i = 0; i < fangDefs.length; i++) {
        const [fx, fy, fz, rx, ry, rz] = fangDefs[i];
        const fang = makeMesh(`hive_entry_fang_${i + 1}`, fangGeo, matClaw);
        fang.position.set(fx, fy, fz);
        fang.rotation.set(rx, ry, rz);
        animGroup.add(fang);
    }
    fangGeo.dispose();

    // 4. Sculpted crest plaque & 512px bio-hex medallion above entrance
    const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.26 * S, 0],
        [0.28 * S, 0.04 * S],
        [0.23 * S, 0.09 * S],
        [0, 0.09 * S]
    ], lodSeg(14, 10)));
    const plaqueMesh = markNamedPart(makeMesh('hive_brood_plaque', plaqueGeo, matCarapace));
    plaqueMesh.position.set(0, baseY + L.entryH * 1.18, L.entryZ - 0.04 * S);
    plaqueMesh.rotation.x = Math.PI * 0.5 - 0.18;
    animGroup.add(plaqueMesh);

    const broodDecalMat = makeCanvasDecal('mat_hive_brood_crest', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.carapace;
        ctx2d.fillRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, w * 0.08, cx, cy, w * 0.46);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.55, pal.membrane);
        grad.addColorStop(1, pal.carapace);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#1C1720';
        ctx2d.lineWidth = 10;
        const hexCenters = [
            [cx, cy],
            [cx - 88, cy - 52],
            [cx + 88, cy - 52],
            [cx - 88, cy + 52],
            [cx + 88, cy + 52],
            [cx, cy - 104],
            [cx, cy + 104]
        ];
        for (const [hx, hy] of hexCenters) {
            ctx2d.beginPath();
            for (let s = 0; s < 6; s++) {
                const a = (Math.PI / 3) * s + Math.PI / 6;
                const px = hx + Math.cos(a) * 48;
                const py = hy + Math.sin(a) * 48;
                if (s === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.fillStyle = glowHex;
            ctx2d.fill();
            ctx2d.stroke();
        }
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.24,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.10,
        nightUseAccent: true
    });
    mountSurfaceDecal('hive_brood_medallion', plaqueMesh, broodDecalMat, [0.40 * S, 0.40 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    // 5. Six radial chitin buttress ribs + chunky organic studs (360-degree silhouette & back_34 polish)
    const studGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0 });
    const ribAngles = [0.62, 1.38, 2.38, 3.18, 4.02, 5.15];
    for (let i = 0; i < ribAngles.length; i++) {
        const ang = ribAngles[i];
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const rFoot = L.rSpireBase * 1.12;
        const rMid = L.rSpireMid * 1.02;
        const rHigh = L.rSpireTop * 0.94;
        const ribPts = [
            [ca * rFoot, baseY - 0.02 * S, sa * rFoot],
            [ca * (rFoot * 0.96), baseY + L.spireH * 0.26, sa * (rFoot * 0.96)],
            [ca * rMid, baseY + L.spireH * 0.56, sa * rMid],
            [ca * rHigh, baseY + L.spireH * 0.84, sa * rHigh]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.22 * S, 0.18 * S, 0.14 * S, 0.09 * S], lodSeg(12, 8), 8, {
            profile: 'd_trim',
            normalHint: [ca, 0.25, sa]
        });
        const ribMesh = makeMesh(`hive_chitin_rib_${i + 1}`, ribGeo, matCarapace);
        animGroup.add(ribMesh);

        const stud = makeMesh(`hive_rib_stud_${i + 1}`, studGeo, matClaw);
        stud.position.set(ca * (rMid + 0.06 * S), baseY + L.spireH * 0.50, sa * (rMid + 0.06 * S));
        stud.rotation.set(sa * 0.5, 0, -ca * 0.5);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 6. Apex queen crown vent & glowing inner brood core (top_down focal anchor)
    const crownBaseY = baseY + L.spireH * 0.88;
    const crownGeo = makeLatheProfile([
        [0, 0],
        [L.rCrown * 0.86, 0],
        [L.rCrown * 1.06, L.crownH * 0.42],
        [L.rCrown * 1.22, L.crownH * 0.88],
        [L.rCrown * 0.96, L.crownH],
        [L.rCrown * 0.64, L.crownH * 0.74],
        [0, L.crownH * 0.68]
    ], lodSeg(16, 10));
    const crownMesh = markNamedPart(makeMesh('hive_crown_vent', crownGeo, matMembrane));
    crownMesh.position.set(0, crownBaseY, -0.04 * S);
    animGroup.add(crownMesh);

    const crownCoreGeo = makeSmoothBlob(L.rCrown * 0.54, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.0, scaleY: 0.64, scaleZ: 1.0 });
    const crownCore = markNamedPart(makeMesh('hive_crown_core', crownCoreGeo, matGlow, false));
    crownCore.position.set(0, crownBaseY + L.crownH * 0.72, -0.04 * S);
    animGroup.add(crownCore);

    // 7. Fungal shelf brackets around mid-spire (front, side & rear storytelling)
    const shelfGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.05 });
    const shelfSpecs = [
        [1.12 * S, baseY + L.spireH * 0.38, 0.38 * S, 0.35],
        [-1.08 * S, baseY + L.spireH * 0.44, 0.44 * S, -0.45],
        [0.74 * S, baseY + L.spireH * 0.56, -0.92 * S, 2.35],
        [-0.68 * S, baseY + L.spireH * 0.32, -1.04 * S, -2.55]
    ];
    for (let i = 0; i < shelfSpecs.length; i++) {
        const [sx, sy, sz, ry] = shelfSpecs[i];
        const shelf = makeMesh(`hive_fungal_shelf_${i + 1}`, shelfGeo, matMembrane);
        shelf.position.set(sx, sy, sz);
        shelf.rotation.set(0.08, ry, (rand() - 0.5) * 0.12);
        animGroup.add(shelf);
    }
    shelfGeo.dispose();

    // 8. Hero asymmetry: Spore vent chimney, bio-vein conduits & opposite side hanging pod arch
    let chimneyGroup = null;
    if (hasSporeChimney) {
        const chimGeo = makeLatheProfile([
            [0, 0],
            [L.rChimney * 1.28, 0],
            [L.rChimney * 0.92, L.chimneyH * 0.45],
            [L.rChimney * 0.76, L.chimneyH * 0.82],
            [L.rChimney * 1.12, L.chimneyH * 0.96],
            [L.rChimney * 0.88, L.chimneyH],
            [L.rChimney * 0.54, L.chimneyH * 0.82],
            [0, L.chimneyH * 0.76]
        ], lodSeg(14, 10));
        const chimneyMesh = markNamedPart(makeMesh('hive_spore_chimney', chimGeo, matChitin));
        chimneyMesh.position.set(L.chimneyX, baseY, L.chimneyZ);
        chimneyMesh.rotation.set(-0.08, 0.25, 0.12);
        animGroup.add(chimneyMesh);
        chimneyGroup = chimneyMesh;

        const chimCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rChimney * 1.38, 0],
            [L.rChimney * 1.24, 0.22 * S],
            [0, 0.24 * S]
        ], lodSeg(12, 8));
        const chimCollar = makeMesh('hive_chimney_collar', chimCollarGeo, matCarapace);
        chimCollar.position.set(L.chimneyX, baseY, L.chimneyZ);
        animGroup.add(chimCollar);

        const chimCoreGeo = makeSmoothBlob(L.rChimney * 0.48, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0 });
        const chimCore = markNamedPart(makeMesh('hive_chimney_core', chimCoreGeo, matGlow, false));
        chimCore.position.set(L.chimneyX - 0.14 * S, baseY + L.chimneyH * 0.86, L.chimneyZ - 0.10 * S);
        animGroup.add(chimCore);

        const vein1Pts = [
            [L.chimneyX + 0.18 * S, baseY + L.chimneyH * 0.52, L.chimneyZ + 0.14 * S],
            [L.chimneyX * 0.56, baseY + L.chimneyH * 0.68, L.chimneyZ * 0.54],
            [-0.44 * S, baseY + L.spireH * 0.48, -0.34 * S]
        ];
        const vein2Pts = [
            [L.chimneyX + 0.22 * S, baseY + L.chimneyH * 0.24, L.chimneyZ + 0.18 * S],
            [L.chimneyX * 0.62, baseY + L.chimneyH * 0.18, L.chimneyZ * 0.58],
            [-0.58 * S, baseY + L.spireH * 0.22, -0.44 * S]
        ];
        animGroup.add(makeMesh('hive_bio_vein_upper', makeTaperedTube(vein1Pts, [0.10 * S, 0.08 * S, 0.11 * S], 10, 7), matMembrane));
        animGroup.add(makeMesh('hive_bio_vein_lower', makeTaperedTube(vein2Pts, [0.12 * S, 0.10 * S, 0.13 * S], 10, 7), matCarapace));

        // Right-front curved tendril bracket + hanging bioluminescent spore lantern pod
        const tendrilPts = [
            [L.rSpireMid * 0.82, baseY + L.spireH * 0.56, 0.24 * S],
            [L.rSpireMid * 1.24, baseY + L.spireH * 0.62, 0.54 * S],
            [L.rSpireMid * 1.48, baseY + L.spireH * 0.52, 0.72 * S]
        ];
        const tendrilTip = tendrilPts[2];
        animGroup.add(markNamedPart(makeMesh('hive_tendril_arm', makeTaperedTube(tendrilPts, [0.12 * S, 0.09 * S, 0.06 * S], 10, 7), matCarapace)));

        const podCenterY = tendrilTip[1] - 0.36 * S;
        makeStrutBetween('hive_pod_tether', tendrilTip, [tendrilTip[0], podCenterY + 0.14 * S, tendrilTip[2]], 0.022 * S, matMembrane, {
            parent: animGroup,
            embed: 0.03 * S
        });
        const podGeo = makeLatheProfile([
            [0, -0.18 * S],
            [0.14 * S, -0.10 * S],
            [0.16 * S, 0.04 * S],
            [0.09 * S, 0.16 * S],
            [0, 0.20 * S]
        ], 12);
        const hangingPod = markNamedPart(makeMesh('hive_hanging_spore_pod', podGeo, matGlow, false));
        hangingPod.position.set(tendrilTip[0], podCenterY, tendrilTip[2]);
        animGroup.add(hangingPod);
    }

    // 9. Bioluminescent monster egg clusters seated in sculpted resin cups inside plinth bounds
    const eggCupGeo = makeLatheProfile([
        [0, 0],
        [L.rEgg * 1.22, 0],
        [L.rEgg * 1.32, 0.12 * S],
        [L.rEgg * 1.08, 0.18 * S],
        [0, 0.12 * S]
    ], 12);
    const eggGeo = makeLatheProfile([
        [0, 0],
        [L.rEgg * 0.84, 0.06 * S],
        [L.rEgg, L.eggH * 0.42],
        [L.rEgg * 0.74, L.eggH * 0.80],
        [L.rEgg * 0.34, L.eggH * 0.96],
        [0, L.eggH]
    ], 12);
    const eggSlots = [
        [1.18 * S, 1.12 * S, 1.00, 0.10, -0.12],
        [-1.16 * S, 1.16 * S, 0.94, 0.08, 0.14],
        [0.42 * S, -1.62 * S, 1.04, -0.12, -0.06],
        [1.56 * S, 0.72 * S, 0.86, 0.06, -0.18],
        [-1.52 * S, 0.76 * S, 0.90, 0.09, 0.16],
        [-0.36 * S, -1.68 * S, 0.92, -0.10, 0.08],
        [1.64 * S, -0.34 * S, 0.84, -0.06, -0.14],
        [-0.92 * S, 1.54 * S, 0.82, 0.14, 0.06],
        [0.98 * S, -1.36 * S, 0.88, -0.11, -0.10]
    ];
    const maxEggDist = L.rPlinth - L.rEgg * 1.42;
    for (let i = 0; i < L.eggCount; i++) {
        const [rawX, rawZ, es, tiltX, tiltZ] = eggSlots[i];
        const dist = Math.hypot(rawX, rawZ);
        const clampRatio = dist > maxEggDist ? maxEggDist / dist : 1.0;
        const ex = rawX * clampRatio;
        const ez = rawZ * clampRatio;
        const cup = makeMesh(`hive_egg_cup_${i + 1}`, eggCupGeo, matMembrane);
        cup.position.set(ex, L.plinthH - 0.03 * S, ez);
        cup.scale.set(es, es, es);
        animGroup.add(cup);

        const egg = makeMesh(`hive_egg_${i + 1}`, eggGeo, matGlow);
        egg.position.set(ex, L.plinthH + 0.04 * S, ez);
        egg.scale.set(es, es, es);
        egg.rotation.set(tiltX, i * 0.7, tiltZ);
        animGroup.add(egg);
    }
    eggCupGeo.dispose();
    eggGeo.dispose();

    // 10. Extra dorsal brood buds for swarming density
    if (eggClusterDensity === 'swarming') {
        const budGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.95 });
        for (const [bi, bx, by, bz] of [
            [1, 0.82 * S, baseY + L.spireH * 0.64, -0.26 * S],
            [2, -0.78 * S, baseY + L.spireH * 0.68, 0.22 * S]
        ]) {
            const bud = makeMesh(`hive_swarm_bud_${bi}`, budGeo, matGlow);
            bud.position.set(bx, by, bz);
            animGroup.add(bud);
        }
        budGeo.dispose();
    }

    // 11. Hardware Interface Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.entryZ + 0.42 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, crownBaseY + L.crownH + 0.04 * S, -0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_emitter', animGroup, [0, crownBaseY + L.crownH * 0.82, -0.04 * S], [0, 0, 0], {
        accepts: ['vfx_breath', 'vfx_status']
    });

    addAutoCollider(plinthMesh, { name: 'col_hive_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([spireMesh, crownMesh, entryArch], {
        name: 'col_hive_spire',
        type: 'capsule',
        parentNode: animGroup,
        layer: 'architecture'
    });
    if (chimneyGroup) {
        addAutoCollider(chimneyGroup, {
            name: 'col_hive_chimney',
            type: 'box',
            parentNode: animGroup,
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}