// Asset: crescent_moon | Pack: weather_sky_vfx_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi 3D crescent moon with lunar craters, dangling star pendant,
// optional cumulus cloud cradle, tilted astrolabe halo, and orbiting celestial stars.

export const meta = {
    id: 'crescent_moon',
    name: 'Celestial Crescent Moon',
    pack: 'weather_sky_vfx_pack',
    archetype: 'vfx_signifier',
    rigClass: 'rotary_mechanism',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.10, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sky_vfx', 'rotary_celestial', 'night_beacon'],
    sceneTags: ['moon', 'crescent', 'celestial', 'night', 'sky', 'stars', 'weather', 'vfx'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lunar_gold', options: ['lunar_gold', 'silver_eclipse', 'blood_harvest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        radius: { type: 'number', group: 'proportion', default: 0.85, min: 0.60, max: 1.15, step: 0.15 },
        starCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasCloudCradle: { type: 'boolean', group: 'structure', default: true },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Golden Crescent Hero',
            values: { colorway: 'lunar_gold', accentColor: '', radius: 0.85, starCount: 5, hasCloudCradle: true, hasHaloRing: true, nightMode: false }
        },
        compact_min: {
            label: 'Minimal Silver Crescent',
            values: { colorway: 'silver_eclipse', accentColor: '', radius: 0.60, starCount: 3, hasCloudCradle: false, hasHaloRing: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Celestial Sovereign',
            values: { colorway: 'lunar_gold', accentColor: '#FFD166', radius: 1.15, starCount: 7, hasCloudCradle: true, hasHaloRing: true, nightMode: false }
        },
        night_or_state: {
            label: 'Midnight Eclipse Glow',
            values: { colorway: 'silver_eclipse', accentColor: '#7CE8FF', radius: 0.90, starCount: 5, hasCloudCradle: true, hasHaloRing: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Harvest Blood Moon',
            values: { colorway: 'blood_harvest', accentColor: '#FF6B4A', radius: 1.00, starCount: 7, hasCloudCradle: false, hasHaloRing: true, nightMode: false }
        }
    },
    relatedAssets: ['radiant_sun_totem', 'cumulus_storm_cloud', 'shooting_star_trail', 'celestial_aurora_veil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeLoftSurface, makeLatheProfile, makeBeveledExtrude, makeSmoothBlob,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, makeVolumetricShellPair, makeShockwaveRingGeo,
        makeCanvasDecal, mountSurfaceDecal,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lunar_gold', 'silver_eclipse', 'blood_harvest'], 'lunar_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const radius = clamp(options.radius, 0.60, 1.15, 0.85);
    const starCount = clampInt(options.starCount, 3, 7, 5);
    const hasCloudCradle = options.hasCloudCradle !== undefined ? Boolean(options.hasCloudCradle) : true;
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, radius, starCount, hasCloudCradle, hasHaloRing, nightMode });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        lunar_gold: {
            moon: '#F6D47A', crater: '#D4A446', trim: '#B8842E', darkMetal: '#2D3448',
            cloud: '#EEF3FA', cloudShadow: '#46526E',
            glow: '#FFE066', ramp: ['#FFFFFF', '#FFF4B8', '#FFBE3B', '#4A2B0C']
        },
        silver_eclipse: {
            moon: '#DDE7F5', crater: '#A3B4CE', trim: '#8A9BB8', darkMetal: '#1F273B',
            cloud: '#E6EEF8', cloudShadow: '#33415C',
            glow: '#7CE8FF', ramp: ['#FFFFFF', '#C7F6FF', '#45B8FF', '#14204A']
        },
        blood_harvest: {
            moon: '#E38452', crater: '#B0522D', trim: '#C98A3E', darkMetal: '#2C1F2D',
            cloud: '#D8C7D6', cloudShadow: '#3D2A3F',
            glow: '#FF6B4A', ramp: ['#FFF2E6', '#FFA07A', '#E03E2D', '#3B0D14']
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lunar_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rMoon: radius,
        rArc: radius * 0.68,
        xShift: radius * 0.22,
        rBodyRadial: radius * 0.30,
        rBodyDepth: radius * 0.24,
        rTip: radius * 0.030,
        rCore: radius * 0.14,
        rRing: radius * 1.12,
        rStarOrbit: radius * 1.04,
        startDeg: 52,
        endDeg: 308
    });

    const evalCrescentAt = (u) => {
        const deg = L.startDeg + (L.endDeg - L.startDeg) * u;
        const rad = (deg * Math.PI) / 180;
        const cx = Math.cos(rad) * L.rArc + L.xShift;
        const cy = Math.sin(rad) * L.rArc;
        const fullness = Math.pow(Math.sin(u * Math.PI), 0.72);
        const rRadial = L.rTip + (L.rBodyRadial - L.rTip) * fullness;
        const rDepth = L.rTip + (L.rBodyDepth - L.rTip) * fullness;
        return { rad, cx, cy, fullness, rRadial, rDepth };
    };

    const makeStarPoints = (ptsCount, rOut, rIn) => {
        const pts = [];
        for (let i = 0; i < ptsCount * 2; i++) {
            const a = (i / (ptsCount * 2)) * Math.PI * 2 + Math.PI * 0.5;
            const r = i % 2 === 0 ? rOut : rIn;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const texWisp = makeVfxAlphaGradient('arcane_glyph_band', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });

    const matMoon = makeMat('mat_lunar_body', 'primary_surface', {
        color: pal.moon, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.78, aoTop: 1.04,
        emissive: pal.moon, emissiveIntensity: nightMode ? 0.16 : 0.03,
        dayEmissive: pal.moon, dayEmissiveIntensity: 0.03,
        nightEmissive: pal.moon, nightEmissiveIntensity: 0.16
    });
    const matCrater = makeMat('mat_lunar_crater', 'secondary_trim', {
        color: pal.crater, roughness: 0.82, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 0.98
    });
    const matBrass = makeMat('mat_celestial_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkBezel = makeMat('mat_celestial_bezel', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matCloud = makeMat('mat_cloud_vinyl', 'stone_mineral', {
        color: pal.cloud, roughness: 0.88, metalness: 0.0,
        aoMode: 'cool', aoBottom: 0.70, aoTop: 1.04
    });
    const matCloudShadow = makeMat('mat_cloud_shadow', 'stone_mineral', {
        color: pal.cloudShadow, roughness: 0.90, metalness: 0.02
    });
    const matStarGlow = makeMat('mat_star_glow', 'emissive_core', {
        color: '#FFFDF5', roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.80,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.80,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });
    const matCoreSolid = makeMat('mat_lunar_core_solid', 'emissive_core', {
        color: '#FFFFFF', roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.90,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.90,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    const matHaloBlend = makeMat('mat_lunar_halo_blend', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.0, transparent: true, opacity: 0.32,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matWispMask = makeMat('mat_lunar_wisp_mask', 'emissive_core', {
        color: '#FFFFFF', map: texWisp, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.20, metalness: 0.0,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.70,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.70,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matClaspDecal = makeCanvasDecal('mat_lunar_clasp_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = '#1E2538';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5CF74';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        ctx.arc(cx - w * 0.04, cy, rOuter * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1E2538';
        ctx.beginPath();
        ctx.arc(cx + w * 0.10, cy - w * 0.04, rOuter * 0.38, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });

    registerMaterialEffect(matWispMask, {
        scrollUV: [0.30, 0],
        pulseHz: roleProfile.materialEffects.pulseHz || 1.2,
        pulseAmpRange: [0.75, 1.30]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lunar_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lunar_body) {
            matByName.mat_lunar_body.color.set(p.moon);
            setDayEmissive(matByName.mat_lunar_body, p.moon, 0.03);
            setNightEmissive(matByName.mat_lunar_body, p.moon, 0.16);
        }
        if (matByName.mat_lunar_crater) matByName.mat_lunar_crater.color.set(p.crater);
        if (matByName.mat_celestial_brass) matByName.mat_celestial_brass.color.set(p.trim);
        if (matByName.mat_celestial_bezel) matByName.mat_celestial_bezel.color.set(p.darkMetal);
        if (matByName.mat_cloud_vinyl) matByName.mat_cloud_vinyl.color.set(p.cloud);
        if (matByName.mat_cloud_shadow) matByName.mat_cloud_shadow.color.set(p.cloudShadow);
        for (const [mName, dInt, nInt] of [
            ['mat_star_glow', 0.80, 1.75],
            ['mat_lunar_core_solid', 0.90, 1.85],
            ['mat_lunar_halo_blend', 0.55, 1.30],
            ['mat_lunar_wisp_mask', 0.70, 1.55]
        ]) {
            if (matByName[mName]) {
                setDayEmissive(matByName[mName], g, dInt);
                setNightEmissive(matByName[mName], g, nInt);
            }
        }
    });

    const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.08, 0.08] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0.05, bobHz: 0.65 }
    }));

    // 1. Primary: Plump Sculpted 3D Crescent Body (makeLoftSurface along C-arc)
    const moonPath = [];
    const moonStations = [];
    const segSteps = 18;
    for (let i = 0; i <= segSteps; i++) {
        const u = i / segSteps;
        const s = evalCrescentAt(u);
        moonPath.push([s.cx, s.cy, 0]);
        moonStations.push({ t: u, profile: 'circle', scaleX: s.rDepth, scaleY: s.rRadial });
    }
    const moonGeo = makeLoftSurface(moonPath, moonStations, {
        tubularSeg: 32, radialSeg: 18, normalHint: [0, 0, 1], smoothCapNormals: true
    });
    const moonMesh = markNamedPart(makeMesh('crescent_moon_body', moonGeo, matMoon));
    moonMesh.userData.allowFloat = true;
    floatPivot.add(moonMesh);
    moonGeo.dispose();

    // Brass horn tip finials at upper & lower crescent tips
    const finialGeo = makeLatheProfile([
        [0, 0], [L.rTip * 1.25, 0.008 * L.rMoon], [L.rTip * 0.95, 0.045 * L.rMoon], [0, 0.072 * L.rMoon]
    ], 12);
    const upVec = new THREE.Vector3(0, 1, 0);
    for (const [idx, uTip, dirSign] of [[0, 0.01, -1], [1, 0.99, 1]]) {
        const s0 = evalCrescentAt(uTip);
        const s1 = evalCrescentAt(uTip + (idx === 0 ? 0.04 : -0.04));
        const tipDir = new THREE.Vector3(s0.cx - s1.cx, s0.cy - s1.cy, 0).normalize();
        const finial = makeMesh(`crescent_horn_cap_${idx === 0 ? 'top' : 'bot'}`, finialGeo, matBrass);
        finial.position.set(s0.cx - tipDir.x * 0.015 * L.rMoon, s0.cy - tipDir.y * 0.015 * L.rMoon, 0);
        finial.quaternion.setFromUnitVectors(upVec, tipDir);
        finial.userData.allowFloat = true;
        floatPivot.add(finial);
    }
    finialGeo.dispose();

    // 2. Secondary: Sculpted Lunar Craters on Front (+Z), Back (-Z), and Outer Spine (-X)
    const craterSpecs = [
        { u: 0.34, phi: 1.22, rFrac: 0.115 },
        { u: 0.52, phi: 1.10, rFrac: 0.145 },
        { u: 0.68, phi: 1.26, rFrac: 0.095 },
        { u: 0.44, phi: 0.08, rFrac: 0.120 },
        { u: 0.40, phi: -1.18, rFrac: 0.130 },
        { u: 0.60, phi: -1.14, rFrac: 0.110 }
    ];
    for (let c = 0; c < craterSpecs.length; c++) {
        const cs = craterSpecs[c];
        const s = evalCrescentAt(cs.u);
        const rCrater = cs.rFrac * L.rMoon;
        const dishGeo = makeLatheProfile([
            [0, 0], [rCrater * 0.72, 0.002 * L.rMoon],
            [rCrater * 0.88, 0.022 * L.rMoon], [rCrater * 1.04, 0.020 * L.rMoon],
            [rCrater * 1.12, -0.016 * L.rMoon], [0, -0.016 * L.rMoon]
        ], 16);
        const nx = Math.cos(s.rad) * Math.cos(cs.phi);
        const ny = Math.sin(s.rad) * Math.cos(cs.phi);
        const nz = Math.sin(cs.phi);
        const nVec = new THREE.Vector3(nx, ny, nz).normalize();
        const embed = 0.022 * L.rMoon;
        const px = s.cx + Math.cos(s.rad) * Math.cos(cs.phi) * (s.rRadial - embed);
        const py = s.cy + Math.sin(s.rad) * Math.cos(cs.phi) * (s.rRadial - embed);
        const pz = Math.sin(cs.phi) * (s.rDepth - embed);
        const crater = makeMesh(`lunar_crater_${c + 1}`, dishGeo, matCrater);
        crater.position.set(px, py, pz);
        crater.quaternion.setFromUnitVectors(upVec, nVec);
        crater.userData.allowFloat = true;
        floatPivot.add(crater);
        dishGeo.dispose();
    }

    // 3. Secondary: Brass Filigree Collar Band & Clasp Medallion (Hero Accent + Decal)
    const bandSlice = evalCrescentAt(0.24);
    const bandPts = [];
    const bandSegs = 20;
    const radAxisX = Math.cos(bandSlice.rad);
    const radAxisY = Math.sin(bandSlice.rad);
    for (let i = 0; i <= bandSegs; i++) {
        const a = (i / bandSegs) * Math.PI * 2;
        const rx = (bandSlice.rRadial + 0.014 * L.rMoon) * Math.cos(a);
        const rz = (bandSlice.rDepth + 0.014 * L.rMoon) * Math.sin(a);
        bandPts.push([bandSlice.cx + radAxisX * rx, bandSlice.cy + radAxisY * rx, rz]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.022 * L.rMoon, 24, 8, { profile: 'd_trim', closed: true });
    const bandMesh = markNamedPart(makeMesh('crescent_filigree_collar', bandGeo, matBrass));
    bandMesh.userData.allowFloat = true;
    floatPivot.add(bandMesh);
    bandGeo.dispose();

    const rMedallion = 0.095 * L.rMoon;
    const claspGeo = makeRoundedBox(rMedallion * 2, rMedallion * 2, 0.036 * L.rMoon, rMedallion * 0.92, { segments: 3, flatAxes: ['z'] });
    const claspMesh = markNamedPart(makeMesh('crescent_clasp_medallion', claspGeo, matDarkBezel));
    claspMesh.position.set(bandSlice.cx, bandSlice.cy, bandSlice.rDepth + 0.018 * L.rMoon);
    claspMesh.userData.allowFloat = true;
    floatPivot.add(claspMesh);
    claspGeo.dispose();

    const claspDecal = mountSurfaceDecal('crescent_clasp_emblem', claspMesh, matClaspDecal, [rMedallion * 1.65, rMedallion * 1.65], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: floatPivot
    });
    if (claspDecal) claspDecal.userData.allowFloat = true;

    // 4. Hero Asymmetry: Dangling 5-Point Star Pendant from Upper Horn Tip
    const hornAnchor = evalCrescentAt(0.045);
    const eyeletGeo = new THREE.TorusGeometry(0.032 * L.rMoon, 0.010 * L.rMoon, 8, 14);
    const eyelet = makeMesh('crescent_pendant_eyelet', eyeletGeo, matBrass);
    eyelet.position.set(hornAnchor.cx, hornAnchor.cy - hornAnchor.rRadial * 0.75, 0);
    eyelet.userData.allowFloat = true;
    floatPivot.add(eyelet);
    eyeletGeo.dispose();

    const pendantTopY = hornAnchor.cy - hornAnchor.rRadial * 0.75 - 0.025 * L.rMoon;
    const pendantStarY = pendantTopY - 0.25 * L.rMoon;
    const chainStrut = makeStrutBetween(
        'crescent_pendant_chain',
        [hornAnchor.cx, pendantTopY, 0],
        [hornAnchor.cx, pendantStarY + 0.06 * L.rMoon, 0],
        0.009 * L.rMoon, matBrass, { embed: 0.014 * L.rMoon, parent: floatPivot }
    );
    chainStrut.userData.allowFloat = true;

    const pendantPts = makeStarPoints(5, 0.135 * L.rMoon, 0.062 * L.rMoon);
    const pendantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pendantPts, 0.036 * L.rMoon, 0.012 * L.rMoon, { bevelSegments: 2 }));
    const pendantStar = markNamedPart(makeMesh('crescent_dangling_star', pendantGeo, matStarGlow));
    pendantStar.position.set(hornAnchor.cx, pendantStarY, 0);
    pendantStar.rotation.set(0.08, -0.18, 0.12);
    pendantStar.userData.allowFloat = true;
    floatPivot.add(pendantStar);
    pendantGeo.dispose();

    // 5. Standard Energy Core (core_pivot) nestled in the inner crescent bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [L.xShift * 0.12, -0.14 * L.rMoon, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 1.1 }
    }));
    const coreOrbGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1));
    const coreShell = makeVolumetricShellPair('lunar_energy_core', coreOrbGeo, matCoreSolid, matHaloBlend, { coreScale: 0.68 });
    coreShell.coreMesh.userData.allowFloat = true;
    coreShell.haloMesh.userData.allowFloat = true;
    corePivot.add(coreShell.group);
    coreOrbGeo.dispose();

    // 6. Toggleable Cumulus Cloud Cradle (hasCloudCradle)
    if (hasCloudCradle) {
        const cloudPuffs = [
            { pos: [-0.36, -0.66, 0.18], r: 0.24, sx: 1.25, sy: 0.82, sz: 0.95 },
            { pos: [-0.06, -0.72, 0.22], r: 0.28, sx: 1.35, sy: 0.80, sz: 0.98 },
            { pos: [0.28, -0.68, 0.16], r: 0.22, sx: 1.20, sy: 0.78, sz: 0.92 },
            { pos: [-0.56, -0.54, 0.08], r: 0.19, sx: 1.15, sy: 0.86, sz: 0.90 },
            { pos: [-0.22, -0.66, -0.18], r: 0.24, sx: 1.30, sy: 0.80, sz: 0.94 },
            { pos: [0.14, -0.70, -0.16], r: 0.21, sx: 1.22, sy: 0.78, sz: 0.90 }
        ];
        for (let i = 0; i < cloudPuffs.length; i++) {
            const cp = cloudPuffs[i];
            const puffGeo = makeSmoothBlob(cp.r * L.rMoon, {
                wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.2,
                scaleX: cp.sx, scaleY: cp.sy, scaleZ: cp.sz, seed: 31 + i * 17
            });
            const puff = makeMesh(`lunar_cloud_puff_${i + 1}`, puffGeo, matCloud);
            puff.position.set(cp.pos[0] * L.rMoon, cp.pos[1] * L.rMoon, cp.pos[2] * L.rMoon);
            puff.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.08);
            puff.userData.allowFloat = true;
            floatPivot.add(puff);
            puffGeo.dispose();
        }
        const shadowBaseGeo = makeSmoothBlob(0.32 * L.rMoon, {
            wSeg: 12, hSeg: 8, amp: 0.04, freq: 1.8, scaleX: 1.65, scaleY: 0.34, scaleZ: 0.85, seed: 99
        });
        const shadowBase = markNamedPart(makeMesh('lunar_cloud_shadow_base', shadowBaseGeo, matCloudShadow));
        shadowBase.position.set(-0.08 * L.rMoon, -0.86 * L.rMoon, 0.02 * L.rMoon);
        shadowBase.userData.allowFloat = true;
        floatPivot.add(shadowBase);
        shadowBaseGeo.dispose();
    }

    // 7. Toggleable Tilted Astrolabe Halo & Sector-Split Wisp Arcs (hasHaloRing)
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (hasHaloRing) {
        const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: [0.32, 0, -0.24] });
        const astrolabeGeo = new THREE.TorusGeometry(L.rRing, 0.020 * L.rMoon, 10, 40);
        astrolabeGeo.rotateX(Math.PI * 0.5);
        const astrolabeRing = markNamedPart(makeMesh('celestial_astrolabe_ring', astrolabeGeo, matDarkBezel));
        astrolabeRing.userData.allowFloat = true;
        ringTiltOffset.add(astrolabeRing);
        astrolabeGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * L.rMoon, 0)));
        for (let b = 0; b < 4; b++) {
            const ba = (b / 4) * Math.PI * 2;
            const bead = makeMesh(`astrolabe_cardinal_bead_${b + 1}`, beadGeo, matBrass);
            bead.position.set(Math.cos(ba) * L.rRing, 0, Math.sin(ba) * L.rRing);
            bead.rotation.set(0, -ba, 0);
            bead.userData.allowFloat = true;
            ringTiltOffset.add(bead);
        }
        beadGeo.dispose();

        for (let a = 0; a < 3; a++) {
            const wispGeo = makeShockwaveRingGeo(L.rRing * 0.86, L.rRing * 1.06, 0.06 * L.rMoon, {
                arcDeg: 95, startDeg: a * 120 + 14, waveCount: 2
            });
            const wisp = makeMesh(`lunar_wisp_arc_${a + 1}`, wispGeo, matWispMask, false);
            wisp.userData.allowFloat = true;
            ringTiltOffset.add(wisp);
            wispGeo.dispose();
        }
    }

    // 8. Orbiting 3D Sculpted Celestial Stars & Stardust Motes (ring_inner_pivot)
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.85 }
    }));

    const star4Pts = makeStarPoints(4, 0.115 * L.rMoon, 0.042 * L.rMoon);
    const orbitStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(star4Pts, 0.030 * L.rMoon, 0.010 * L.rMoon, { bevelSegments: 2 }));
    for (let s = 0; s < starCount; s++) {
        const ang = (s / starCount) * Math.PI * 2 + 0.42;
        const rOrb = L.rStarOrbit * (0.86 + (s % 2) * 0.18);
        const yOrb = ((s % 3) - 1) * 0.38 * L.rMoon;
        const starMesh = makeMesh(`orbiting_star_${s + 1}`, orbitStarGeo, matStarGlow);
        starMesh.position.set(Math.cos(ang) * rOrb, yOrb, Math.sin(ang) * rOrb);
        starMesh.rotation.set(0.18 * (s % 2 === 0 ? 1 : -1), -ang + Math.PI * 0.5, 0.14);
        const sc = s % 2 === 0 ? 1.0 : 0.72;
        starMesh.scale.set(sc, sc, sc);
        starMesh.userData.allowFloat = true;
        ringInnerPivot.add(starMesh);
    }
    orbitStarGeo.dispose();

    const moteGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * L.rMoon, 0));
    for (let m = 0; m < 4; m++) {
        const ma = (m / 4) * Math.PI * 2 + 0.85;
        const mote = makeMesh(`stardust_mote_${m + 1}`, moteGeo, matBrass, false);
        mote.position.set(Math.cos(ma) * L.rMoon * 0.78, (m % 2 === 0 ? 0.52 : -0.44) * L.rMoon, Math.sin(ma) * L.rMoon * 0.78);
        mote.userData.allowFloat = true;
        ringInnerPivot.add(mote);
    }
    moteGeo.dispose();

    addSocket('vfx_origin', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_crescent_moon', type: 'sphere', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}