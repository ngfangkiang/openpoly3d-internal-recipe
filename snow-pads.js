// Asset: snow_pads | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi arctic snow stepping pads on a glacial ice bed with frosted boulder, pine sprigs, trail rune decal, and optional bioluminescent frost crystals.
// Hardware: static_diorama | Sockets: front_entry, tile_center | Colliders: 1 terrain box

export const meta = {
    id: 'snow_pads',
    name: 'Snow Pads',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stepping_pads', 'terrain_scatter', 'night_glow'],
    sceneTags: ['snow', 'pads', 'ice', 'arctic', 'tundra', 'winter', 'stepping_stones', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_frost', options: ['glacier_frost', 'aurora_mint', 'twilight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padCount: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        snowDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        hasFrostCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Frost Pads', values: { colorway: 'glacier_frost', accentColor: '', padCount: 4, snowDepth: 1.0, hasFrostCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Trio Pads', values: { colorway: 'glacier_frost', accentColor: '', padCount: 3, snowDepth: 0.75, hasFrostCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Aurora Drift', values: { colorway: 'aurora_mint', accentColor: '', padCount: 5, snowDepth: 1.3, hasFrostCrystals: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Frostlight Night', values: { colorway: 'twilight_cobalt', accentColor: '#00E5FF', padCount: 4, snowDepth: 1.1, hasFrostCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Tundra Steps', values: { colorway: 'aurora_mint', accentColor: '#72F2EB', padCount: 5, snowDepth: 0.85, hasFrostCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_arch', 'frozen_pine_tree', 'tundra_camp_lantern', 'glacier_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_frost', 'aurora_mint', 'twilight_cobalt'], 'glacier_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padCount = clampInt(options.padCount, 3, 5, 4);
    const snowDepth = clamp(options.snowDepth, 0.7, 1.35, 1.0);
    const hasFrostCrystals = options.hasFrostCrystals !== undefined ? Boolean(options.hasFrostCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, padCount, snowDepth, hasFrostCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_frost: { snow: '#EEF5FB', ice: '#82CCF0', slate: '#5A6878', pine: '#2E6F40', crystal: '#00E5FF', frostInk: '#5FA8D3' },
        aurora_mint: { snow: '#EFF9F8', ice: '#76D9CC', slate: '#4F656B', pine: '#2A7254', crystal: '#4EF2C8', frostInk: '#4DA69B' },
        twilight_cobalt: { snow: '#E4ECF8', ice: '#679EE6', slate: '#465166', pine: '#2B5B50', crystal: '#38D6FF', frostInk: '#4F7EC2' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_frost;
    const glowHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        padCount,
        snowDepth,
        bedW: (1.92 + (padCount - 3) * 0.22) * S,
        bedD: (1.76 + (padCount - 3) * 0.20) * S,
        bedH: 0.08 * S,
        padBaseH: 0.13 * S,
        snowCapH: 0.14 * snowDepth * S,
        rHeroPad: 0.56 * S,
        rMedPad: 0.42 * S,
        rSmallPad: 0.32 * S,
        boulderScale: 0.26 * S,
        crystalH: 0.34 * S
    });

    const matSnow = makeMat('mat_snow_powder', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.01,
        aoMode: 'cool', aoBottom: 0.72, aoTop: 1.0, weathering: 'none'
    });
    const matIce = makeMat('mat_glacial_ice', 'secondary_trim', {
        color: pal.ice, roughness: 0.16, metalness: 0.14,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12, surfaceFinish: 'glossy',
        aoMode: 'cool', aoBottom: 0.68
    });
    const matSlate = makeMat('mat_tundra_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.86, metalness: 0.03,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle',
        aoMode: 'cool', aoBottom: 0.60
    });
    const matPine = makeMat('mat_frost_pine', 'cloth_accent', {
        color: pal.pine, roughness: 0.78, metalness: 0.02, aoBottom: 0.58
    });
    const matHardware = makeMat('mat_cairn_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_frost_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_frost;
        const g = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_snow_powder) matByName.mat_snow_powder.color.set(p.snow);
        if (matByName.mat_glacial_ice) matByName.mat_glacial_ice.color.set(p.ice);
        if (matByName.mat_tundra_slate) matByName.mat_tundra_slate.color.set(p.slate);
        if (matByName.mat_frost_pine) matByName.mat_frost_pine.color.set(p.pine);
        if (matByName.mat_frost_crystal) {
            matByName.mat_frost_crystal.color.set(g);
            setDayEmissive(matByName.mat_frost_crystal, g, 0.24);
            setNightEmissive(matByName.mat_frost_crystal, g, 1.55);
        }
    });

    // Grounded frozen ice-sheet plinth uniting all stepping pads with zero floating parts
    const iceBedGeo = makeLatheProfile([
        [0, 0],
        [0.48 * L.bedW, 0],
        [0.50 * L.bedW, L.bedH * 0.48],
        [0.46 * L.bedW, L.bedH],
        [0, L.bedH]
    ], 18, [1.0, 1.0, L.bedD / L.bedW], 42);
    const iceBed = markNamedPart(makeMesh('snow_pad_ice_bed', iceBedGeo, matIce));
    iceBed.position.set(0, 0, 0);
    animGroup.add(iceBed);

    const bedRimGeo = makeRoundedBox(L.bedW * 0.88, L.bedH * 0.65, L.bedD * 0.88, 0.04 * S, 2, 2.45, 0.96);
    const bedRim = makeMesh('snow_pad_slate_subbase', bedRimGeo, matSlate);
    bedRim.position.set(0, L.bedH * 0.34, 0);
    animGroup.add(bedRim);

    const padSpecs = [
        { name: 'hero', x: -0.06 * S, z: -0.04 * S, r: L.rHeroPad, hBoost: 0.04 * S, sx: 1.08, sz: 0.96, yaw: 0.14 },
        { name: 'front', x: 0.16 * S, z: 0.56 * S, r: L.rMedPad, hBoost: 0.0, sx: 1.04, sz: 0.92, yaw: -0.22 },
        { name: 'left', x: 0.54 * S, z: -0.26 * S, r: L.rMedPad * 0.92, hBoost: 0.015 * S, sx: 0.96, sz: 1.06, yaw: 0.35 },
        { name: 'rear', x: -0.52 * S, z: -0.44 * S, r: L.rSmallPad * 1.08, hBoost: 0.025 * S, sx: 1.05, sz: 0.95, yaw: -0.32 },
        { name: 'side', x: -0.58 * S, z: 0.34 * S, r: L.rSmallPad, hBoost: -0.01 * S, sx: 0.94, sz: 1.05, yaw: 0.42 }
    ].slice(0, L.padCount);

    let heroSnowCapMesh = null;
    let heroTopY = L.bedH + L.padBaseH + L.snowCapH;

    for (let i = 0; i < padSpecs.length; i++) {
        const ps = padSpecs[i];
        const baseY = L.bedH - 0.016 * S;
        const slabH = L.padBaseH + ps.hBoost;

        // Stepped chiseled slate foundation slab
        const slateGeo = makeFaceted(makeLatheProfile([
            [0, 0],
            [ps.r * 0.96, 0],
            [ps.r * 1.02, slabH * 0.42],
            [ps.r * 0.92, slabH],
            [0, slabH]
        ], 10, [ps.sx, 1.0, ps.sz], 36));
        const slateMesh = markNamedPart(makeMesh(`snow_pad_base_${ps.name}`, bakeConvexEdgeHighlight(slateGeo, 0.14, 0.28), matSlate));
        slateMesh.position.set(ps.x, baseY, ps.z);
        slateMesh.rotation.set((rand() - 0.5) * 0.03, ps.yaw, (rand() - 0.5) * 0.03);
        animGroup.add(slateMesh);

        // Glacial ice collar inset cleanly above slate foundation
        const iceCollarH = 0.055 * S;
        const iceCollarGeo = makeLatheProfile([
            [0, 0],
            [ps.r * 0.95, 0],
            [ps.r * 1.01, iceCollarH * 0.55],
            [ps.r * 0.94, iceCollarH],
            [0, iceCollarH]
        ], 12, [ps.sx, 1.0, ps.sz], 38);
        const iceCollar = makeMesh(`snow_pad_ice_rim_${ps.name}`, iceCollarGeo, matIce);
        iceCollar.position.set(ps.x, baseY + slabH - 0.018 * S, ps.z);
        iceCollar.rotation.y = ps.yaw;
        animGroup.add(iceCollar);

        // Plump vinyl snowdrift pillow cap overhanging the ice collar
        const capH = L.snowCapH * (i === 0 ? 1.12 : 0.95);
        const capY = baseY + slabH + iceCollarH - 0.024 * S;
        const snowCapGeo = makeLatheProfile([
            [0, 0],
            [ps.r * 0.98, 0],
            [ps.r * 1.07, capH * 0.34],
            [ps.r * 1.02, capH * 0.72],
            [ps.r * 0.76, capH * 0.96],
            [0, capH]
        ], 18, [ps.sx, 1.0, ps.sz], 52);
        const snowCap = markNamedPart(makeMesh(`snow_pad_cap_${ps.name}`, snowCapGeo, matSnow));
        snowCap.position.set(ps.x, capY, ps.z);
        snowCap.rotation.y = ps.yaw;
        animGroup.add(snowCap);

        if (i === 0) {
            heroSnowCapMesh = snowCap;
            heroTopY = capY + capH;
        }

        // Sculpted snowdrift rim ridge hugging the back-3/4 edge of each pad
        const ridgePts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = ps.yaw + Math.PI * 0.75 + (k / 6) * Math.PI * 0.72;
            const rr = ps.r * 0.86;
            ridgePts.push([
                ps.x + Math.cos(ang) * rr * ps.sx,
                capY + capH * 0.78 + Math.sin((k / 6) * Math.PI) * 0.025 * S,
                ps.z + Math.sin(ang) * rr * ps.sz
            ]);
        }
        const ridgeGeo = makeTaperedTube(ridgePts, [0.024 * S, 0.048 * S, 0.056 * S, 0.052 * S, 0.044 * S, 0.032 * S, 0.020 * S], 12, 8, { capEnds: true });
        animGroup.add(makeMesh(`snow_pad_drift_ridge_${ps.name}`, ridgeGeo, matSnow));

        // Grounded frost pebbles flanking each pad base
        for (let p = 0; p < 2; p++) {
            const pAng = ps.yaw + p * 2.4 + 0.55;
            const rPebble = (0.045 + p * 0.015) * S;
            const px = ps.x + Math.cos(pAng) * (ps.r * 0.96 * ps.sx);
            const pz = ps.z + Math.sin(pAng) * (ps.r * 0.96 * ps.sz);
            const pebGeo = makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: i * 11 + p + 3 });
            const peb = makeMesh(`snow_pad_pebble_${ps.name}_${p + 1}`, pebGeo, p === 0 ? matSlate : matIce);
            peb.position.set(px, L.bedH + rPebble * 0.35, pz);
            peb.rotation.set((rand() - 0.5) * 0.10, pAng, (rand() - 0.5) * 0.10);
            animGroup.add(peb);
        }
    }

    // Hero asymmetric frosted glacial boulder + snow crown on rear-right shoulder
    const bX = -0.34 * S, bZ = -0.18 * S;
    const boulderGeo = makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: 0.18 * S },
        { op: 'add', pos: [-0.09 * S, 0.09 * S, 0.06 * S], r: 0.13 * S },
        { op: 'add', pos: [0.08 * S, 0.10 * S, -0.07 * S], r: 0.12 * S }
    ], { resolution: 14, blend: 0.06 * S, noiseAmp: 0.018 * S, seed: 29 }));
    const heroBoulder = markNamedPart(makeMesh('snow_pad_frost_boulder', bakeConvexEdgeHighlight(boulderGeo, 0.16, 0.25), matSlate));
    heroBoulder.position.set(bX, heroTopY - 0.07 * S, bZ);
    heroBoulder.rotation.y = 0.45;
    animGroup.add(heroBoulder);

    const boulderSnowGeo = makeSmoothBlob(0.135 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.18, scaleY: 0.52, scaleZ: 1.06, seed: 41 });
    const boulderSnow = makeMesh('snow_pad_boulder_cap', boulderSnowGeo, matSnow);
    boulderSnow.position.set(bX, heroTopY + 0.19 * S, bZ);
    animGroup.add(boulderSnow);

    // Stylized vinyl frosted pine sprigs tucked behind the hero boulder and left pad
    const sprigSpecs = [
        { name: 'hero_pine', x: -0.20 * S, y: heroTopY - 0.02 * S, z: -0.30 * S, s: 1.0 },
        { name: 'left_pine', x: 0.42 * S, y: L.bedH + L.padBaseH + L.snowCapH * 0.72, z: -0.40 * S, s: 0.82 }
    ];
    for (const sp of sprigSpecs) {
        const tier1Geo = makeLatheProfile([
            [0, 0], [0.11 * S * sp.s, 0.02 * S], [0.08 * S * sp.s, 0.11 * S * sp.s], [0.02 * S, 0.22 * S * sp.s], [0, 0.24 * S * sp.s]
        ], 9, null, 34);
        const pineMesh = makeMesh(`snow_pad_sprig_${sp.name}`, tier1Geo, matPine);
        pineMesh.position.set(sp.x, sp.y, sp.z);
        pineMesh.rotation.set(0.06, rand() * Math.PI, -0.05);
        animGroup.add(pineMesh);

        const tipSnowGeo = makeSmoothBlob(0.055 * S * sp.s, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.1, scaleY: 0.65, scaleZ: 1.1, seed: 53 });
        const tipSnow = makeMesh(`snow_pad_sprig_snow_${sp.name}`, tipSnowGeo, matSnow);
        tipSnow.position.set(sp.x, sp.y + 0.19 * S * sp.s, sp.z);
        animGroup.add(tipSnow);
    }

    // 512px top-down snow-rune & footprint medallion decal on the hero pad
    const trailDecalMat = makeCanvasDecal('mat_snow_pad_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frostInk;
        ctx2d.lineWidth = w * 0.022;
        ctx2d.globalAlpha = 0.72;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76);
            ctx2d.stroke();
            const bx = cx + Math.cos(a) * r * 0.56, by = cy + Math.sin(a) * r * 0.56;
            for (const sgn of [-1, 1]) {
                const ba = a + sgn * 0.62;
                ctx2d.beginPath();
                ctx2d.moveTo(bx, by);
                ctx2d.lineTo(bx + Math.cos(ba) * r * 0.16, by + Math.sin(ba) * r * 0.16);
                ctx2d.stroke();
            }
        }
        ctx2d.fillStyle = pal.frostInk;
        ctx2d.globalAlpha = 0.55;
        for (const [fx, fy, fr] of [[-0.14, 0.10, 0.06], [0.12, -0.08, 0.06]]) {
            ctx2d.beginPath();
            ctx2d.ellipse(cx + fx * w, cy + fy * h, fr * w, fr * 1.45 * h, 0.25, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, {
        width: 512, height: 512, roughness: 0.78, metalness: 0.04, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });
    if (heroSnowCapMesh) {
        mountSurfaceDecal('snow_pad_frost_medallion', heroSnowCapMesh, trailDecalMat, [L.rHeroPad * 1.12, L.rHeroPad * 1.12], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // Optional frost crystal cluster + metal cairn collar (structure knob toggling geometry)
    if (hasFrostCrystals) {
        const cryBaseX = 0.34 * S, cryBaseZ = 0.08 * S, cryBaseY = heroTopY - 0.04 * S;
        const collarGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.12 * S, 0.03 * S], [0.095 * S, 0.05 * S], [0, 0.05 * S]
        ], 10, null, 35);
        const collarMesh = markNamedPart(makeMesh('snow_pad_crystal_collar', collarGeo, matHardware));
        collarMesh.position.set(cryBaseX, cryBaseY, cryBaseZ);
        animGroup.add(collarMesh);

        const shards = [
            { name: 'main', dx: 0, dz: 0, h: L.crystalH, r: 0.065 * S, rx: 0.08, rz: -0.10 },
            { name: 'side_a', dx: 0.06 * S, dz: 0.04 * S, h: L.crystalH * 0.68, r: 0.046 * S, rx: 0.24, rz: -0.26 },
            { name: 'side_b', dx: -0.05 * S, dz: -0.04 * S, h: L.crystalH * 0.56, r: 0.040 * S, rx: -0.20, rz: 0.22 }
        ];
        for (const sh of shards) {
            const cGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [sh.r * 0.85, 0],
                [sh.r, sh.h * 0.38],
                [sh.r * 0.78, sh.h * 0.78],
                [0, sh.h]
            ], 6, null, 28));
            const cMesh = markNamedPart(makeMesh(`snow_pad_crystal_${sh.name}`, bakeConvexEdgeHighlight(cGeo, 0.18, 0.22), matCrystal));
            cMesh.position.set(cryBaseX + sh.dx, cryBaseY + 0.02 * S, cryBaseZ + sh.dz);
            cMesh.rotation.set(sh.rx, rand() * Math.PI, sh.rz);
            animGroup.add(cMesh);
        }

        // Secondary frost-crystal bud on the front pad rim for back-to-front visual rhythm
        const budGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.044 * S, 0.08 * S], [0, 0.16 * S]
        ], 6, null, 28));
        const budMesh = makeMesh('snow_pad_front_crystal_bud', bakeConvexEdgeHighlight(budGeo, 0.16, 0.24), matCrystal);
        budMesh.position.set(0.38 * S, L.bedH + L.padBaseH * 0.75, 0.62 * S);
        budMesh.rotation.set(0.22, 0.5, -0.18);
        animGroup.add(budMesh);
    }

    addSocket('tile_center', animGroup, [-0.06 * S, heroTopY, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0.16 * S, L.bedH + L.padBaseH + L.snowCapH * 0.92, 0.56 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_snow_pads_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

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