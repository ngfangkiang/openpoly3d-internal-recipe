// Asset: hex_deep_ocean_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Pointy-Top +Z 1.732m Deep Ocean Hex Tile with Dual-Strata Abyssal Skirt, Rolling Swells, Sea-Stack & Buoy

export const meta = {
    id: 'hex_deep_ocean_tile',
    name: 'Hex Deep Ocean Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'coastal_water_road'],
    sceneTags: ['hex', 'tile', 'strategy', 'ocean', 'deep_sea', 'water', 'maritime', 'abyss', 'reef'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_sapphire', options: ['abyssal_sapphire', 'stormy_slate', 'bioluminescent_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        swellLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        waveCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasNavigationBuoy: { type: 'boolean', group: 'structure', default: true },
        hasAbyssalSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Deep Sapphire Swell', values: { colorway: 'abyssal_sapphire', accentColor: '', swellLevel: 2, waveCount: 4, hasNavigationBuoy: true, hasAbyssalSpire: true, nightMode: false } },
        compact_min: { label: 'Calm Open Abyss', values: { colorway: 'abyssal_sapphire', accentColor: '', swellLevel: 1, waveCount: 2, hasNavigationBuoy: false, hasAbyssalSpire: false, nightMode: false } },
        grand_max: { label: 'Stormy Sea-Stack', values: { colorway: 'stormy_slate', accentColor: '', swellLevel: 4, waveCount: 6, hasNavigationBuoy: true, hasAbyssalSpire: true, nightMode: false } },
        night_or_state: { label: 'Bioluminescent Night Tide', values: { colorway: 'bioluminescent_teal', accentColor: '#00E5FF', swellLevel: 3, waveCount: 5, hasNavigationBuoy: true, hasAbyssalSpire: true, nightMode: true } },
        alt_silhouette: { label: 'Sunken Reef Spire', values: { colorway: 'stormy_slate', accentColor: '#FF9E2C', swellLevel: 3, waveCount: 4, hasNavigationBuoy: false, hasAbyssalSpire: true, nightMode: false } }
    },
    relatedAssets: ['hex_coastal_harbor_tile', 'hex_coral_reef_tile', 'hex_arctic_iceberg_tile', 'hex_volcanic_atoll_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        makeGroup, makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_sapphire', 'stormy_slate', 'bioluminescent_teal'], 'abyssal_sapphire');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const swellLevel = clampInt(options.swellLevel, 1, 4, 2);
    const waveCount = clampInt(options.waveCount, 2, 6, 4);
    const hasNavigationBuoy = options.hasNavigationBuoy !== undefined ? Boolean(options.hasNavigationBuoy) : true;
    const hasAbyssalSpire = options.hasAbyssalSpire !== undefined ? Boolean(options.hasAbyssalSpire) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, swellLevel, waveCount, hasNavigationBuoy, hasAbyssalSpire, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_sapphire: {
            bedrock: '#253142', rock: '#485668', waterCol: '#0E4878', waterTop: '#166CA8',
            waveBody: '#1D7EC0', foam: '#E8F6FC', coral: '#E86F5A', kelp: '#2B7A62',
            buoyHull: '#C93B4B', brass: '#D4A24C', steel: '#A8B6C4',
            biolum: '#00E5FF', beacon: '#FF9E2C'
        },
        stormy_slate: {
            bedrock: '#222933', rock: '#46505C', waterCol: '#1C3C54', waterTop: '#295470',
            waveBody: '#356685', foam: '#DCE8F0', coral: '#C96A52', kelp: '#2A5E56',
            buoyHull: '#B83A44', brass: '#C89848', steel: '#95A2B0',
            biolum: '#48C8E8', beacon: '#FF9E2C'
        },
        bioluminescent_teal: {
            bedrock: '#1B2A38', rock: '#3B5263', waterCol: '#0B4D5C', waterTop: '#127385',
            waveBody: '#188EA0', foam: '#DDFBF8', coral: '#F06A82', kelp: '#268C72',
            buoyHull: '#C93B4B', brass: '#D4A24C', steel: '#B0C2D0',
            biolum: '#00F0D8', beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_sapphire;
    const biolumHex = resolveHex(accentColor, pal.biolum);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const swellLift = (swellLevel - 1) * 0.012;
    const surfThick = 0.022 + swellLift;
    const topY = 0.008 + swellLift;
    const spireH = 0.28 + swellLevel * 0.055;
    const L = strictLayout({
        R: 1.0, skirtDepth: 0.40, colDepth: 0.16,
        swellLift, surfThick, topY,
        spireX: -0.34, spireZ: -0.26, spireH,
        buoyX: 0.30, buoyZ: 0.24
    });

    const rockMicro = roleProfile.primaryMicroKind || 'stone';
    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: rockMicro
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04, microTexture: true, microKind: rockMicro
    });
    const matWaterCol = makeMat('mat_hex_water_col', 'primary_surface', {
        color: pal.waterCol, roughness: 0.24, metalness: 0.08
    });
    const matWaterTop = makeMat('mat_hex_water_top', 'glass_clear', {
        color: pal.waterTop, roughness: 0.12, metalness: 0.12, clearcoat: 0.85, clearcoatRoughness: 0.12
    });
    const matWaveBody = makeMat('mat_hex_wave_body', 'primary_surface', {
        color: pal.waveBody, roughness: 0.16, metalness: 0.10, clearcoat: 0.65, clearcoatRoughness: 0.18
    });
    const matFoam = makeMat('mat_hex_foam', 'secondary_trim', {
        color: pal.foam, roughness: 0.74, metalness: 0.02
    });
    const matCoral = makeMat('mat_hex_coral', 'organic_skin', {
        color: pal.coral, roughness: 0.48, metalness: 0.04
    });
    const matKelp = makeMat('mat_hex_kelp', 'organic_skin', {
        color: pal.kelp, roughness: 0.56, metalness: 0.02
    });
    const matBuoyHull = makeMat('mat_hex_buoy_hull', 'cloth_accent', {
        color: pal.buoyHull, roughness: 0.44, metalness: 0.06
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.85
    });
    const matSteel = makeMat('mat_hex_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.82
    });
    const matBiolum = makeMat('mat_hex_biolum', 'emissive_core', {
        color: biolumHex, roughness: 0.14, metalness: 0.10,
        emissive: biolumHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: biolumHex, dayEmissiveIntensity: 0.28,
        nightEmissive: biolumHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_hex_beacon', 'emissive_core', {
        color: beaconHex, roughness: 0.10, metalness: 0.12,
        emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
        nightEmissive: beaconHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCaustics = makeCanvasDecal('mat_hex_ocean_caustics', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, w * 0.05, cx, cy, w * 0.46);
        grad.addColorStop(0, 'rgba(6, 36, 68, 0.36)');
        grad.addColorStop(0.55, 'rgba(20, 128, 178, 0.18)');
        grad.addColorStop(1, 'rgba(130, 224, 255, 0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = 'rgba(168, 238, 255, 0.28)';
        ctx.lineWidth = 4;
        for (let r = 0.14; r <= 0.40; r += 0.12) {
            ctx.beginPath();
            for (let a = 0; a <= Math.PI * 2 + 0.1; a += 0.18) {
                const rad = w * (r + Math.sin(a * 5 + r * 14) * 0.018);
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (a === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(232, 248, 255, 0.36)';
        ctx.lineWidth = 3;
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2 + 0.3;
            const dist = w * (0.16 + (k % 3) * 0.09);
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 18 + (k % 2) * 10, ang, ang + 1.35);
            ctx.stroke();
        }
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.14, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_sapphire;
        const bio = rHex(applied.accentColor, p.biolum);
        const bcn = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_water_col) matByName.mat_hex_water_col.color.set(p.waterCol);
        if (matByName.mat_hex_water_top) matByName.mat_hex_water_top.color.set(p.waterTop);
        if (matByName.mat_hex_wave_body) matByName.mat_hex_wave_body.color.set(p.waveBody);
        if (matByName.mat_hex_foam) matByName.mat_hex_foam.color.set(p.foam);
        if (matByName.mat_hex_coral) matByName.mat_hex_coral.color.set(p.coral);
        if (matByName.mat_hex_kelp) matByName.mat_hex_kelp.color.set(p.kelp);
        if (matByName.mat_hex_buoy_hull) matByName.mat_hex_buoy_hull.color.set(p.buoyHull);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_steel) matByName.mat_hex_steel.color.set(p.steel);
        if (matByName.mat_hex_biolum) {
            matByName.mat_hex_biolum.color.set(bio);
            setDayEmissive(matByName.mat_hex_biolum, bio, 0.28);
            setNightEmissive(matByName.mat_hex_biolum, bio, 1.45);
        }
        if (matByName.mat_hex_beacon) {
            matByName.mat_hex_beacon.color.set(bcn);
            setDayEmissive(matByName.mat_hex_beacon, bcn, 0.35);
            setNightEmissive(matByName.mat_hex_beacon, bcn, 1.65);
        }
    });

    const makeHexPts = (rHex) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rHex, Math.sin(ang) * rHex]);
        }
        return pts;
    };

    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_abyssal_bedrock', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const colGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.colDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const colMesh = markNamedPart(makeMesh('hex_ocean_column', colGeo, matWaterCol));
    colMesh.position.set(0, -L.colDepth * 0.5 + 0.002, 0);
    animGroup.add(colMesh);
    colGeo.dispose();

    const surfGeo = makeBeveledExtrude(makeHexPts(L.R * 0.945), L.surfThick, 0.010, { axis: 'y', bevelSegments: 2 });
    const surfMesh = markNamedPart(makeMesh('hex_ocean_surface', surfGeo, matWaterTop));
    surfMesh.position.set(0, L.topY - L.surfThick * 0.5, 0);
    animGroup.add(surfMesh);
    surfGeo.dispose();

    mountSurfaceDecal('hex_ocean_caustics_decal', surfMesh, matCaustics, [1.46, 1.46], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const waveSlots = [
        { cx: -0.04, cz: 0.44, yaw: 0.18, span: 0.44 },
        { cx: 0.08, cz: -0.44, yaw: -0.22, span: 0.42 },
        { cx: 0.46, cz: -0.14, yaw: 1.15, span: 0.36 },
        { cx: -0.48, cz: 0.18, yaw: -1.10, span: 0.38 },
        { cx: -0.14, cz: 0.22, yaw: 0.32, span: 0.30 },
        { cx: 0.18, cz: -0.22, yaw: -0.28, span: 0.32 }
    ];
    for (let i = 0; i < waveCount; i++) {
        const sl = waveSlots[i % waveSlots.length];
        const crestH = 0.022 + swellLevel * 0.011 + (i % 2) * 0.006;
        const wPts = [];
        const fPts = [];
        for (let s = 0; s <= 4; s++) {
            const u = s / 4;
            const lx = (u - 0.5) * sl.span;
            const lz = Math.sin(u * Math.PI) * 0.065;
            const arch = Math.sin(u * Math.PI);
            const wx = sl.cx + lx * Math.cos(sl.yaw) - lz * Math.sin(sl.yaw);
            const wz = sl.cz + lx * Math.sin(sl.yaw) + lz * Math.cos(sl.yaw);
            wPts.push([wx, L.topY - 0.012 + arch * crestH, wz]);
            fPts.push([wx, L.topY + 0.002 + arch * (crestH + 0.012), wz]);
        }
        const waveGeo = makeTaperedTube(wPts, [0.012, 0.028, 0.036, 0.028, 0.012], 10, 7, {
            profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.72
        });
        const waveMesh = markNamedPart(makeMesh(`hex_ocean_wave_${i + 1}`, waveGeo, matWaveBody));
        animGroup.add(waveMesh);
        waveGeo.dispose();

        const foamGeo = makeTaperedTube(fPts, [0.005, 0.014, 0.018, 0.014, 0.005], 10, 6, {
            profile: 'round'
        });
        const foamMesh = makeMesh(`hex_wave_foam_${i + 1}`, foamGeo, matFoam);
        animGroup.add(foamMesh);
        foamGeo.dispose();
    }

    const shoalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.082, 0)));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.22;
        const rDist = 0.56 + (p % 2) * 0.06;
        const rx = Math.cos(pa) * rDist;
        const rz = Math.sin(pa) * rDist;
        const shoal = makeMesh(`hex_shoal_rock_${p + 1}`, shoalGeo, p % 2 === 0 ? matRock : matBedrock);
        shoal.position.set(rx, L.topY - 0.016, rz);
        shoal.scale.set(1.22, 0.48 + (p % 2) * 0.14, 0.92);
        shoal.rotation.set((rand() - 0.5) * 0.18, pa + 0.4, (rand() - 0.5) * 0.18);
        animGroup.add(shoal);
    }
    shoalGeo.dispose();

    const bioGeo = makeSmoothBlob(0.028, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.15 });
    const bioCoords = [[-0.18, 0.34], [0.42, -0.30], [-0.46, 0.02], [0.16, -0.36]];
    for (let b = 0; b < bioCoords.length; b++) {
        const [bx, bz] = bioCoords[b];
        const bMesh = makeMesh(`hex_biolum_node_${b + 1}`, bioGeo, matBiolum, false);
        bMesh.position.set(bx, L.topY - 0.004, bz);
        bMesh.rotation.y = b * 1.1;
        animGroup.add(bMesh);
    }
    bioGeo.dispose();

    for (let f = 0; f < 4; f++) {
        const fa = (f / 4) * Math.PI * 2 + 0.55;
        const rArc = 0.58;
        const arcPts = [];
        for (let s = 0; s <= 4; s++) {
            const ang = fa + (s - 2) * 0.16;
            arcPts.push([Math.cos(ang) * rArc, L.topY - 0.002, Math.sin(ang) * rArc]);
        }
        const fArcGeo = makeTaperedTube(arcPts, [0.006, 0.015, 0.018, 0.015, 0.006], 8, 6);
        const fArc = makeMesh(`hex_foam_arc_${f + 1}`, fArcGeo, matFoam);
        animGroup.add(fArc);
        fArcGeo.dispose();
    }

    if (hasAbyssalSpire) {
        const spirePts = [
            [0, 0], [0.16, 0.01], [0.145, 0.08], [0.105, L.spireH * 0.55],
            [0.062, L.spireH * 0.86], [0.022, L.spireH], [0, L.spireH + 0.01]
        ];
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spirePts, 7)));
        const spireMesh = markNamedPart(makeMesh('hex_spire_main', spireGeo, matRock));
        spireMesh.position.set(L.spireX, L.topY - 0.04, L.spireZ);
        spireMesh.rotation.set(0.06, 0.52, -0.08);
        animGroup.add(spireMesh);
        spireGeo.dispose();

        const shPts = [
            [0, 0], [0.11, 0.01], [0.095, 0.06], [0.062, L.spireH * 0.45],
            [0.024, L.spireH * 0.62], [0, L.spireH * 0.64]
        ];
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shPts, 6)));
        const shMesh = makeMesh('hex_spire_shoulder', shGeo, matBedrock);
        shMesh.position.set(L.spireX + 0.11, L.topY - 0.035, L.spireZ + 0.06);
        shMesh.rotation.set(-0.08, 1.2, 0.14);
        animGroup.add(shMesh);
        shGeo.dispose();

        const ringPts = [];
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            const rRing = 0.175 + (k % 2) * 0.018;
            ringPts.push([L.spireX + Math.cos(ang) * rRing, L.topY + 0.002, L.spireZ + Math.sin(ang) * rRing]);
        }
        const sFoamGeo = makeTaperedTube(ringPts, 0.016, 16, 6, { closed: true });
        const sFoam = makeMesh('hex_spire_foam_ring', sFoamGeo, matFoam);
        animGroup.add(sFoam);
        sFoamGeo.dispose();

        const coralGeo = makeSmoothBlob(0.048, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05 });
        for (const [ci, ox, oy, oz] of [[1, 0.09, 0.04, -0.07], [2, -0.08, 0.025, 0.09]]) {
            const cMesh = makeMesh(`hex_spire_coral_${ci}`, coralGeo, matCoral);
            cMesh.position.set(L.spireX + ox, L.topY + oy, L.spireZ + oz);
            cMesh.rotation.set(0.2 * ci, ci * 1.4, -0.15);
            animGroup.add(cMesh);
        }
        coralGeo.dispose();

        for (let ki = 0; ki < 2; ki++) {
            const dir = ki === 0 ? 1 : -1;
            const kPts = [
                [L.spireX + dir * 0.07, L.topY - 0.02, L.spireZ + 0.08],
                [L.spireX + dir * 0.12, L.topY + 0.05, L.spireZ + 0.12],
                [L.spireX + dir * 0.09, L.topY + 0.13, L.spireZ + 0.15]
            ];
            const kGeo = makeTaperedTube(kPts, [0.018, 0.014, 0.005], 8, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1] });
            const kMesh = makeMesh(`hex_spire_kelp_${ki + 1}`, kGeo, matKelp);
            animGroup.add(kMesh);
            kGeo.dispose();
        }
    }

    if (hasNavigationBuoy) {
        const buoyGroup = makeGroup('hex_navigation_buoy');
        buoyGroup.position.set(L.buoyX, L.topY - 0.022, L.buoyZ);
        buoyGroup.rotation.set(0.05 + swellLevel * 0.02, 0.42, -0.045);
        animGroup.add(buoyGroup);

        const hullPts = [
            [0, 0], [0.095, 0.005], [0.112, 0.032], [0.105, 0.075],
            [0.082, 0.105], [0.076, 0.115], [0, 0.118]
        ];
        const hullGeo = makeLatheProfile(hullPts, 14);
        const hullMesh = markNamedPart(makeMesh('hex_buoy_hull', hullGeo, matBuoyHull));
        buoyGroup.add(hullMesh);
        hullGeo.dispose();

        const bandPts = [
            [0, 0.052], [0.114, 0.054], [0.114, 0.074], [0, 0.076]
        ];
        const bandGeo = makeLatheProfile(bandPts, 14);
        const bandMesh = makeMesh('hex_buoy_brass_band', bandGeo, matBrass);
        buoyGroup.add(bandMesh);
        bandGeo.dispose();

        const bFoamPts = [];
        for (let k = 0; k < 8; k++) {
            const ang = (k / 8) * Math.PI * 2;
            bFoamPts.push([Math.cos(ang) * 0.122, 0.024, Math.sin(ang) * 0.122]);
        }
        const bFoamGeo = makeTaperedTube(bFoamPts, 0.013, 16, 6, { closed: true });
        const bFoam = makeMesh('hex_buoy_foam_collar', bFoamGeo, matFoam);
        buoyGroup.add(bFoam);
        bFoamGeo.dispose();

        for (let s = 0; s < 3; s++) {
            const ang = (s / 3) * Math.PI * 2 + 0.3;
            const pA = [Math.cos(ang) * 0.062, 0.105, Math.sin(ang) * 0.062];
            const pB = [Math.cos(ang) * 0.036, 0.235, Math.sin(ang) * 0.036];
            makeStrutBetween(`hex_buoy_strut_${s + 1}`, pA, pB, [0.0085, 0.0075], matSteel, {
                embed: 0.012, radialSeg: 6, parent: buoyGroup
            });
        }

        const deckPts = [[0, 0.225], [0.052, 0.228], [0.052, 0.244], [0, 0.246]];
        const deckGeo = makeLatheProfile(deckPts, 12);
        const deckMesh = makeMesh('hex_buoy_platform', deckGeo, matBrass);
        buoyGroup.add(deckMesh);
        deckGeo.dispose();

        const corePts = [[0, 0.240], [0.030, 0.244], [0.032, 0.282], [0.024, 0.295], [0, 0.298]];
        const coreGeo = makeLatheProfile(corePts, 12);
        const coreMesh = markNamedPart(makeMesh('hex_buoy_lantern_core', coreGeo, matBeacon, false));
        buoyGroup.add(coreMesh);
        coreGeo.dispose();

        const capPts = [[0, 0.292], [0.044, 0.294], [0.036, 0.312], [0.010, 0.324], [0, 0.332]];
        const capGeo = makeLatheProfile(capPts, 12);
        const capMesh = makeMesh('hex_buoy_lantern_cap', capGeo, matSteel);
        buoyGroup.add(capMesh);
        capGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}