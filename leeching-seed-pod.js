// Asset: leeching_seed_pod | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Predatory bioluminescent parasitic seed pod with hinged calyx petals, pulsing siphon core, and creeping leech tendrils.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'leeching_seed_pod',
    name: 'Leeching Seed Pod',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_core', 'parasitic_flora', 'night_glow'],
    sceneTags: ['plant', 'flora', 'pod', 'alien', 'parasitic', 'bioluminescent', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'venom_violet', options: ['venom_violet', 'bog_crimson', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.80, max: 1.35, step: 0.05 },
        petalOpen: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.1 },
        hasLeechTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Venom Violet Pod', values: { colorway: 'venom_violet', accentColor: '', podHeight: 1.05, petalOpen: 0.45, hasLeechTendrils: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Bud', values: { colorway: 'bog_crimson', accentColor: '', podHeight: 0.80, petalOpen: 0.10, hasLeechTendrils: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Apex Siphon Bloom', values: { colorway: 'abyssal_teal', accentColor: '', podHeight: 1.35, petalOpen: 0.85, hasLeechTendrils: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Feed', values: { colorway: 'venom_violet', accentColor: '#FF3B6B', podHeight: 1.15, petalOpen: 0.70, hasLeechTendrils: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Maw Husk', values: { colorway: 'bog_crimson', accentColor: '#00E5FF', podHeight: 1.10, petalOpen: 0.95, hasLeechTendrils: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['alien_spore_lantern', 'parasitic_vine_arch', 'bioluminescent_crystal_cluster', 'exoplanet_slime_pool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, registerStyleUpdater, registerMaterialEffect,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeTaperedTube, makeLoftSurface, makeImplicitBlob,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['venom_violet', 'bog_crimson', 'abyssal_teal'], 'venom_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podHeight = clamp(options.podHeight, 0.80, 1.35, 1.05);
    const petalOpen = clamp(options.petalOpen, 0.0, 1.0, 0.45);
    const hasLeechTendrils = options.hasLeechTendrils !== undefined ? Boolean(options.hasLeechTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podHeight, petalOpen, hasLeechTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        venom_violet: {
            soil: '#3B3647', stone: '#4F5666', root: '#462E4E',
            husk: '#5B3A78', inner: '#9E3868', thorn: '#D6C4A8',
            glow: '#39FF88', glass: '#B5FFE0'
        },
        bog_crimson: {
            soil: '#3D352E', stone: '#57534E', root: '#4A2B24',
            husk: '#6E2E3A', inner: '#B84A39', thorn: '#E0CBA8',
            glow: '#FF9E2C', glass: '#FFD8A8'
        },
        abyssal_teal: {
            soil: '#2A3A42', stone: '#485A66', root: '#22414A',
            husk: '#28666E', inner: '#3E8E84', thorn: '#CFE2E6',
            glow: '#00E5FF', glass: '#B8F6FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.venom_violet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        podH: podHeight * S,
        moundH: 0.20 * S,
        rMound: 0.56 * S,
        bulbBaseY: 0.15 * S,
        bulbH: podHeight * 0.62 * S,
        rBulb: 0.30 * S,
        rCalyxRim: 0.19 * S,
        calyxRimY: 0.15 * S + podHeight * 0.58 * S,
        petalLen: podHeight * 0.44 * S,
        petalW: 0.21 * S,
        coreY: 0.15 * S + podHeight * 0.63 * S,
        rCore: 0.135 * S,
        coreH: 0.25 * S,
        rTendril: 0.036 * S,
        openPitchRad: (0.12 + petalOpen * 0.88)
    });

    const matSoil = makeMat('mat_pod_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_pod_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRoot = makeMat('mat_pod_root', 'wood_natural', {
        color: pal.root, roughness: 0.78, metalness: 0.03,
        microKind: 'bark', weathering: 'subtle'
    });
    const matHusk = makeMat('mat_pod_husk', 'primary_surface', {
        color: pal.husk, roughness: 0.46, metalness: 0.04,
        microKind: 'hide_wrinkle', aoBottom: 0.56
    });
    const matInner = makeMat('mat_pod_inner', 'secondary_trim', {
        color: pal.inner, roughness: 0.36, metalness: 0.05,
        microKind: 'scales', aoBottom: 0.60
    });
    const matThorn = makeMat('mat_pod_thorn', 'organic_skin', {
        color: pal.thorn, roughness: 0.32, metalness: 0.10,
        microKind: 'horn_bone'
    });
    const matCore = makeMat('mat_pod_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.75, pulseAmpRange: [0.82, 1.18] });

    const matMucus = makeMat('mat_pod_mucus_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.08,
        transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.venom_violet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_soil) matByName.mat_pod_soil.color.set(p.soil);
        if (matByName.mat_pod_stone) matByName.mat_pod_stone.color.set(p.stone);
        if (matByName.mat_pod_root) matByName.mat_pod_root.color.set(p.root);
        if (matByName.mat_pod_husk) matByName.mat_pod_husk.color.set(p.husk);
        if (matByName.mat_pod_inner) matByName.mat_pod_inner.color.set(p.inner);
        if (matByName.mat_pod_thorn) matByName.mat_pod_thorn.color.set(p.thorn);
        if (matByName.mat_pod_mucus_glass) matByName.mat_pod_mucus_glass.color.set(p.glass);
        if (matByName.mat_pod_core_glow) {
            matByName.mat_pod_core_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_core_glow, g, 0.42);
            setNightEmissive(matByName.mat_pod_core_glow, g, 1.55);
        }
    });

    // 1. Grounded Mossy Earth Mound & Stepped Stone Plinth
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.moundH * 0.44, 0], r: [L.rMound, L.moundH * 0.56, L.rMound * 0.96] },
        { op: 'add', pos: [0.24 * S, L.moundH * 0.34, 0.18 * S], r: [0.24 * S, L.moundH * 0.42, 0.22 * S] },
        { op: 'add', pos: [-0.26 * S, L.moundH * 0.36, -0.16 * S], r: [0.26 * S, L.moundH * 0.46, 0.24 * S] },
        { op: 'sub', pos: [0.16 * S, L.moundH * 0.96, -0.20 * S], r: [0.11 * S, 0.08 * S, 0.11 * S] }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.015 * S, noiseFreq: 4.2, seed: 17 });
    moundGeo.computeBoundingBox();
    if (moundGeo.boundingBox && moundGeo.boundingBox.min.y < 0) {
        moundGeo.translate(0, -moundGeo.boundingBox.min.y, 0);
    }
    const moundMesh = markNamedPart(makeMesh('pod_soil_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const plinthRingGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rMound * 0.88, 0],
        [L.rMound * 0.92, 0.045 * S],
        [L.rMound * 0.78, 0.095 * S],
        [0, 0.095 * S]
    ], 10)));
    const plinthRing = makeMesh('pod_base_stone_ring', plinthRingGeo, matStone);
    animGroup.add(plinthRing);

    // Hero Asymmetric Host Boulder (Back-Left -X / -Z narrative anchor)
    const hostRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.20 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.95, seed: 41
    })));
    const hostRock = markNamedPart(makeMesh('pod_asym_host_rock', hostRockGeo, matStone));
    hostRock.position.set(-0.34 * S, L.moundH * 0.72, -0.24 * S);
    hostRock.rotation.set(0.12, 0.55, -0.18);
    animGroup.add(hostRock);

    // 2. Bulbous Ribbed Pod Belly (Closed Watertight Lathe Solid)
    const evalBulbR = (t) => {
        if (t < 0.15) return L.rBulb * (0.76 + (t / 0.15) * 0.24);
        if (t < 0.60) return L.rBulb * (1.0 + Math.sin(((t - 0.15) / 0.45) * Math.PI) * 0.12);
        return L.rBulb * (1.0 - ((t - 0.60) / 0.40) * 0.36);
    };
    const bulbProfile = [[0, 0]];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        bulbProfile.push([evalBulbR(t), t * L.bulbH]);
    }
    bulbProfile.push([L.rCalyxRim * 0.78, L.bulbH * 0.96]);
    bulbProfile.push([0, L.bulbH * 0.82]);
    const bulbMesh = markNamedPart(makeMesh('pod_bulb_body', makeLatheProfile(bulbProfile, 22), matHusk));
    bulbMesh.position.set(0, L.bulbBaseY, 0);
    animGroup.add(bulbMesh);

    // Fleshy Calyx Rim Collar
    const collarGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rCalyxRim * 0.74, -0.02 * S],
        [L.rCalyxRim * 1.14, 0.018 * S],
        [L.rCalyxRim * 1.18, 0.052 * S],
        [L.rCalyxRim * 0.92, 0.072 * S],
        [L.rCalyxRim * 0.72, 0.035 * S],
        [0, 0.02 * S]
    ], 20);
    const calyxCollar = markNamedPart(makeMesh('pod_calyx_collar', collarGeo, matInner));
    calyxCollar.position.set(0, L.calyxRimY - 0.03 * S, 0);
    animGroup.add(calyxCollar);

    // 6 Sculpted Vertical Husk Ribs & Bioluminescent Pustules (360-degree detail)
    const pustuleGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.72, seed: 7 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.26;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const ribPts = [];
        const ribRadii = [];
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const rAt = evalBulbR(t) + 0.012 * S;
            ribPts.push([sn * rAt, L.bulbBaseY + t * L.bulbH * 0.96, cs * rAt]);
            ribRadii.push((0.038 - Math.abs(t - 0.45) * 0.026) * S);
        }
        const ribGeo = makeTaperedTube(ribPts, ribRadii, 12, 8, { profile: 'd_trim', normalHint: [sn, 0, cs] });
        animGroup.add(makeMesh(`pod_husk_rib_${i}`, ribGeo, matRoot));

        const pT = 0.36 + (i % 2) * 0.24;
        const pAng = ang + Math.PI / 6;
        const pR = evalBulbR(pT) - 0.006 * S;
        const pustule = makeMesh(`pod_sap_pustule_${i}`, pustuleGeo, matCore, false);
        pustule.position.set(Math.sin(pAng) * pR, L.bulbBaseY + pT * L.bulbH, Math.cos(pAng) * pR);
        pustule.rotation.y = pAng;
        animGroup.add(pustule);
    }
    pustuleGeo.dispose();

    // 512px Cellular Bio-Stigma Decal on Front Belly
    const stigmaMat = makeCanvasDecal('mat_pod_bio_stigma', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.1, cx, cy, rMax);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.45, pal.inner);
        grad.addColorStop(1, 'rgba(30,15,40,0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.028;
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.22, cy + Math.sin(a) * rMax * 0.22);
            ctx2d.quadraticCurveTo(
                cx + Math.cos(a + 0.32) * rMax * 0.58, cy + Math.sin(a + 0.32) * rMax * 0.58,
                cx + Math.cos(a) * rMax * 0.84, cy + Math.sin(a) * rMax * 0.84
            );
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.28, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('pod_front_stigma', bulbMesh, stigmaMat, [0.22 * S, 0.22 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 3. 4 Hinged Calyx Husk Petals (Zeroed Rest Pose + Offset Sink for petalOpen)
    const petalPath = [
        [0, 0, 0],
        [0, L.petalLen * 0.28, 0.032 * S],
        [0, L.petalLen * 0.62, 0.022 * S],
        [0, L.petalLen * 0.88, -0.038 * S],
        [0, L.petalLen, -0.095 * S]
    ];
    const petalStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.044 * S, scaleY: L.petalW * 0.44 },
        { t: 0.30, profile: 'd_trim', scaleX: 0.052 * S, scaleY: L.petalW * 0.54 },
        { t: 0.68, profile: 'd_trim', scaleX: 0.038 * S, scaleY: L.petalW * 0.40 },
        { t: 0.90, profile: 'd_trim', scaleX: 0.022 * S, scaleY: L.petalW * 0.18 },
        { t: 1.0, profile: 'd_trim', scaleX: 0.010 * S, scaleY: 0.012 * S }
    ];
    const petalGeo = makeLoftSurface(petalPath, petalStations, {
        tubularSeg: 14, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0]
    });
    const veinPts = [
        [0, 0.02 * S, -0.012 * S],
        [0, L.petalLen * 0.32, 0.008 * S],
        [0, L.petalLen * 0.68, -0.006 * S],
        [0, L.petalLen * 0.92, -0.068 * S]
    ];
    const veinGeo = makeTaperedTube(veinPts, [0.024 * S, 0.028 * S, 0.018 * S, 0.008 * S], 10, 6);
    const fangGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.016 * S, 0.045 * S], [0.006 * S, 0.088 * S], [0, 0.105 * S]
    ], 8);

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const mount = makeGroup(`petal_${i}_mount`);
        mount.position.set(0, L.calyxRimY, 0);
        mount.rotation.y = ang;
        animGroup.add(mount);

        const petalPivot = markNamedPart(mountPivotAtLocal(`petal_${i}_pivot`, mount, [0, 0, L.rCalyxRim * 0.92], {
            role: 'petal_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x'], limitsDeg: { x: [-15, 65] }
        }));
        const petalOffset = makeOffsetGroup(petalPivot, `petal_${i}_offset`, { rot: [L.openPitchRad, 0, 0] });

        const pMesh = makeMesh(`pod_petal_husk_${i}`, petalGeo, matHusk);
        const vMesh = makeMesh(`pod_petal_vein_${i}`, veinGeo, matInner);
        const fMesh = makeMesh(`pod_petal_fang_${i}`, fangGeo, matThorn);
        fMesh.position.set(0, L.petalLen * 0.92, -0.072 * S);
        fMesh.rotation.x = -1.15;
        petalOffset.add(pMesh, vMesh, fMesh);
    }
    petalGeo.dispose(); veinGeo.dispose(); fangGeo.dispose();

    // 4. Pulsing Leeching Siphon Core (core_pivot Standard Energy Core Node)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.015 * S, bobHz: 0.8 }
    }));

    const coreBodyGeo = makeLatheProfile([
        [0, -L.coreH * 0.45],
        [L.rCore * 0.65, -L.coreH * 0.40],
        [L.rCore * 1.02, -L.coreH * 0.06],
        [L.rCore * 0.92, L.coreH * 0.24],
        [L.rCore * 0.54, L.coreH * 0.46],
        [0, L.coreH * 0.54]
    ], 18);
    const coreMesh = markNamedPart(makeMesh('pod_siphon_core', coreBodyGeo, matCore, false));
    corePivot.add(coreMesh);

    const mucusGeo = makeLatheProfile([
        [0, -L.coreH * 0.42],
        [L.rCore * 0.82, -L.coreH * 0.36],
        [L.rCore * 1.20, -L.coreH * 0.04],
        [L.rCore * 1.08, L.coreH * 0.28],
        [L.rCore * 0.66, L.coreH * 0.50],
        [0, L.coreH * 0.60]
    ], 18);
    const mucusMesh = makeMesh('pod_siphon_mucus_shell', mucusGeo, matMucus, false);
    corePivot.add(mucusMesh);

    const siphonMouthGeo = makeLatheProfile([
        [0, 0],
        [L.rCore * 0.36, 0],
        [L.rCore * 0.56, 0.042 * S],
        [L.rCore * 0.44, 0.078 * S],
        [L.rCore * 0.24, 0.055 * S],
        [0, 0.030 * S]
    ], 14);
    const siphonMouth = makeMesh('pod_siphon_mouth', siphonMouthGeo, matInner);
    siphonMouth.position.set(0, L.coreH * 0.44, 0);
    corePivot.add(siphonMouth);

    // 5. Hero Asymmetric Feeder Stalk (Front-Right +X / +Z Silhouette Break)
    const feederPts = [
        [0.14 * S, L.bulbBaseY + L.bulbH * 0.34, 0.12 * S],
        [0.34 * S, L.bulbBaseY + L.bulbH * 0.56, 0.20 * S],
        [0.44 * S, L.bulbBaseY + L.bulbH * 0.88, 0.26 * S],
        [0.38 * S, L.bulbBaseY + L.bulbH * 1.08, 0.32 * S]
    ];
    const feederStalk = markNamedPart(makeMesh('pod_asym_feeder_stalk', makeTaperedTube(feederPts, [0.055 * S, 0.042 * S, 0.032 * S, 0.026 * S], 12, 8), matRoot));
    animGroup.add(feederStalk);

    const feederHead = makeMesh('pod_asym_feeder_bulb', makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 0.92, scaleY: 1.18, scaleZ: 1.05, seed: 29 }), matHusk);
    feederHead.position.set(0.38 * S, L.bulbBaseY + L.bulbH * 1.10, 0.33 * S);
    feederHead.rotation.set(0.35, 0.40, -0.25);
    animGroup.add(feederHead);

    const feederOrb = makeMesh('pod_asym_feeder_orb', makeSmoothBlob(0.046 * S, { wSeg: 8, hSeg: 6, amp: 0.05, seed: 31 }), matCore, false);
    feederOrb.position.set(0.39 * S, L.bulbBaseY + L.bulbH * 1.14, 0.39 * S);
    animGroup.add(feederOrb);

    // 6. Anchor Roots Gripping Mound & Host Stone
    const suckerGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.072 * S, 0.022 * S], [0.042 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.12;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const rEnd = L.rMound * (0.76 + rand() * 0.10);
        const rootPts = [
            [sn * L.rBulb * 0.65, L.bulbBaseY + 0.10 * S, cs * L.rBulb * 0.65],
            [sn * L.rMound * 0.48, L.moundH * 0.92, cs * L.rMound * 0.48],
            [sn * rEnd, 0.048 * S, cs * rEnd]
        ];
        animGroup.add(makeMesh(`pod_anchor_root_${i}`, makeTaperedTube(rootPts, [0.058 * S, 0.044 * S, 0.030 * S], 10, 7), matRoot));

        const pad = makeMesh(`pod_root_sucker_${i}`, suckerGeo, matInner);
        pad.position.set(sn * rEnd, 0.008 * S, cs * rEnd);
        animGroup.add(pad);
    }
    suckerGeo.dispose();

    // 7. Structure Knob: Creeping Leeching Tendrils, Satellite Spore Buds & Inner Siphon Whips
    if (hasLeechTendrils) {
        const blisterGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.78, scaleZ: 1.1, seed: 53 });
        for (let t = 0; t < 4; t++) {
            const ang = (t / 4) * Math.PI * 2 + 0.55;
            const cs = Math.cos(ang), sn = Math.sin(ang);
            const perpX = cs, perpZ = -sn;
            const curl = (t % 2 === 0 ? 1 : -1) * 0.11 * S;
            const tPts = [
                [sn * L.rBulb * 0.72, L.bulbBaseY + 0.06 * S, cs * L.rBulb * 0.72],
                [sn * L.rMound * 0.54 + perpX * curl, L.moundH * 0.72, cs * L.rMound * 0.54 + perpZ * curl],
                [sn * L.rMound * 0.88 - perpX * curl * 0.5, 0.055 * S, cs * L.rMound * 0.88 - perpZ * curl * 0.5],
                [sn * (L.rMound + 0.10 * S), 0.032 * S, cs * (L.rMound + 0.10 * S)]
            ];
            animGroup.add(markNamedPart(makeMesh(`pod_leech_tendril_${t}`, makeTaperedTube(tPts, [L.rTendril * 1.1, L.rTendril * 0.9, L.rTendril * 0.65, L.rTendril * 0.42], 12, 7), matInner)));

            const blister = makeMesh(`pod_tendril_blister_${t}`, blisterGeo, matCore, false);
            blister.position.set(sn * (L.rMound + 0.07 * S), 0.040 * S, cs * (L.rMound + 0.07 * S));
            animGroup.add(blister);
        }
        blisterGeo.dispose();

        // 3 Non-Overlapping Satellite Spore Buds
        const budSpecs = [
            [0.34 * S, -0.24 * S, 0.12 * S, 0.18],
            [-0.28 * S, 0.30 * S, 0.10 * S, -0.22],
            [0.06 * S, -0.38 * S, 0.09 * S, 0.14]
        ];
        for (const [bi, [bx, bz, bH, tiltZ]] of budSpecs.entries()) {
            const budBody = makeMesh(`pod_spore_bud_${bi}`, makeLatheProfile([
                [0, 0], [0.048 * S, 0], [0.062 * S, bH * 0.55], [0.036 * S, bH], [0, bH * 1.05]
            ], 10), matHusk);
            budBody.position.set(bx, L.moundH * 0.62, bz);
            budBody.rotation.z = tiltZ;
            animGroup.add(budBody);

            const budCap = makeMesh(`pod_spore_cap_${bi}`, makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.06, seed: 61 + bi }), matCore, false);
            budCap.position.set(bx - Math.sin(tiltZ) * bH * 0.95, L.moundH * 0.62 + Math.cos(tiltZ) * bH * 0.95, bz);
            animGroup.add(budCap);
        }

        // 2 Arching Inner Siphon Feeder Whips
        for (const [wi, sgn] of [-1, 1].entries()) {
            const whipPts = [
                [sgn * 0.05 * S, L.coreY - 0.02 * S, 0.02 * S],
                [sgn * 0.14 * S, L.coreY + L.petalLen * 0.56, 0.10 * S],
                [sgn * 0.24 * S, L.coreY + L.petalLen * 0.72, 0.18 * S],
                [sgn * 0.28 * S, L.coreY + L.petalLen * 0.54, 0.24 * S]
            ];
            animGroup.add(makeMesh(`pod_siphon_whip_${wi}`, makeTaperedTube(whipPts, [0.020 * S, 0.016 * S, 0.012 * S, 0.006 * S], 12, 6), matThorn));
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.45, L.rMound + 0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('roof_mount', corePivot, [0, L.coreH * 0.56, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(moundMesh, { name: 'col_pod_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(bulbMesh, { name: 'col_pod_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}