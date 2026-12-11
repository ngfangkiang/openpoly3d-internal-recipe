// Asset: alloy_wheel_rim | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'alloy_wheel_rim',
    name: 'Forged Alloy Wheel Rim',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'automotive_display', 'rotary_wheel'],
    sceneTags: ['ecommerce', 'automotive', 'wheel', 'rim', 'alloy', 'showcase', 'motorsport', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gunmetal_forged', options: ['gunmetal_forged', 'champagne_gold', 'gloss_silver', 'stealth_bronze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rimWidth: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.44, step: 0.04 },
        spokeCount: { type: 'number', group: 'structure', default: 5, min: 5, max: 7, step: 1 },
        hasBrakeAssembly: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gunmetal Forged 5-Spoke', values: { colorway: 'gunmetal_forged', accentColor: '', rimWidth: 0.34, spokeCount: 5, hasBrakeAssembly: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Silver Rim Only', values: { colorway: 'gloss_silver', accentColor: '', rimWidth: 0.28, spokeCount: 5, hasBrakeAssembly: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Deep-Dish Gold 7-Spoke', values: { colorway: 'champagne_gold', accentColor: '', rimWidth: 0.44, spokeCount: 7, hasBrakeAssembly: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Showroom Edition', values: { colorway: 'gunmetal_forged', accentColor: '#00E5FF', rimWidth: 0.34, spokeCount: 6, hasBrakeAssembly: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Track Bronze 6-Spoke', values: { colorway: 'stealth_bronze', accentColor: '#FF9E2C', rimWidth: 0.38, spokeCount: 6, hasBrakeAssembly: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carbon_racing_bucket_seat', 'turbocharger_cutaway', 'motorsport_helmet_display', 'hydraulic_floor_jack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gunmetal_forged', 'champagne_gold', 'gloss_silver', 'stealth_bronze'], 'gunmetal_forged');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rimWidth = clamp(options.rimWidth, 0.28, 0.44, 0.34);
    const spokeCount = clampInt(options.spokeCount, 5, 7, 5);
    const hasBrakeAssembly = options.hasBrakeAssembly !== undefined ? Boolean(options.hasBrakeAssembly) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rimWidth, spokeCount, hasBrakeAssembly, nightMode, scale: S });

    const PALETTES = {
        gunmetal_forged: { alloy: '#4A525E', lip: '#C8D2DC', caliper: '#C93B4B', plinth: '#23272F', glow: '#00E5FF' },
        champagne_gold: { alloy: '#C9A45C', lip: '#E5ECF2', caliper: '#23272F', plinth: '#262320', glow: '#FF9E2C' },
        gloss_silver: { alloy: '#B8C4D0', lip: '#E8EFF5', caliper: '#2F6FD6', plinth: '#252A34', glow: '#00E5FF' },
        stealth_bronze: { alloy: '#7B5E43', lip: '#9BA6B2', caliper: '#FF9E2C', plinth: '#22252B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.gunmetal_forged;
    const accentHex = resolveHex(accentColor, pal.caliper);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rOuter = 0.44 * S;
    const rBarrelInner = 0.375 * S;
    const rimW = rimWidth * S;
    const halfW = rimW * 0.5;
    const plinthH = 0.14 * S;
    const wheelCenterY = plinthH + rOuter + 0.032 * S;
    const zHubFront = Math.max(0.035 * S, halfW - Math.min(0.085 * S, halfW * 0.54));
    const zRotor = -halfW * 0.24;

    const L = strictLayout({
        S,
        rOuter,
        rBarrelInner,
        rHub: 0.132 * S,
        rCap: 0.056 * S,
        rLug: 0.088 * S,
        rRotorOuter: 0.305 * S,
        rRotorHat: 0.148 * S,
        rimW,
        halfW,
        plinthW: 0.84 * S,
        plinthH,
        plinthD: rimW + 0.24 * S,
        wheelCenterY,
        zHubFront,
        zRotor,
        spokeCount,
        hasBrakeAssembly: hasBrakeAssembly ? 1 : 0
    });

    const matAlloy = makeMat('mat_rim_alloy', 'primary_surface', {
        color: pal.alloy, roughness: 0.24, metalness: 0.54,
        hdrMetalness: 0.90, hdrClearcoat: 0.42, hdrClearcoatRoughness: 0.16,
        aoAxis: 'radial_y'
    });
    const matLip = makeMat('mat_rim_lip', 'metal_hardware', {
        color: pal.lip, roughness: 0.18, metalness: 0.58,
        hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matDarkMetal = makeMat('mat_rim_dark_metal', 'metal_hardware', {
        color: '#363D47', roughness: 0.36, metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matRotor = makeMat('mat_rim_rotor', 'metal_hardware', {
        color: '#8E97A4', roughness: 0.32, metalness: 0.55,
        hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matCaliper = makeMat('mat_rim_caliper', 'cloth_accent', {
        color: accentHex, roughness: 0.16, metalness: 0.24,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matCarbon = makeMat('mat_rim_carbon', 'secondary_trim', {
        color: '#2B3038', roughness: 0.38, metalness: 0.12,
        microKind: 'carbon_weave'
    });
    const matPlinth = makeMat('mat_rim_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rim_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gunmetal_forged;
        const aHex = rHex(applied.accentColor, p.caliper);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rim_alloy) matByName.mat_rim_alloy.color.set(p.alloy);
        if (matByName.mat_rim_lip) matByName.mat_rim_lip.color.set(p.lip);
        if (matByName.mat_rim_caliper) matByName.mat_rim_caliper.color.set(aHex);
        if (matByName.mat_rim_plinth) matByName.mat_rim_plinth.color.set(p.plinth);
        if (matByName.mat_rim_glow) {
            matByName.mat_rim_glow.color.set(gHex);
            setDayEmissive(matByName.mat_rim_glow, gHex, 0.25);
            setNightEmissive(matByName.mat_rim_glow, gHex, 1.45);
        }
    });

    const segRadial = lodSeg(36, 20);
    const segSmall = lodSeg(12, 8);

    // ---- 1. Showroom Display Plinth, Cradle Chocks & Rear Hub Stanchion ----
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.008 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinthLed = makeMesh(
        'showcase_plinth_led',
        makeRoundedBox(L.plinthW * 0.72, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.4),
        matGlow,
        false
    );
    plinthLed.position.set(0, L.plinthH - 0.014 * S, L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(plinthLed);

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6),
        matDarkMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, -0.012 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_rim_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#10141C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 28, 12, h - 56);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('FORGED 6061-T6 ALLOY', 54, 72, w - 80);
        ctx2d.fillStyle = '#9BA6B2';
        ctx2d.font = '600 22px monospace';
        ctx2d.fillText(`20x${(rimWidth * 30).toFixed(1)}J  |  ${spokeCount}-SPOKE  |  5x114.3`, 54, 114, w - 80);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const chock = markNamedPart(makeMesh(
            `showcase_cradle_${tag}`,
            makeRoundedBox(0.085 * S, 0.095 * S, L.rimW * 0.88, 0.016 * S, 2, 2.5),
            matDarkMetal
        ));
        chock.position.set(sx * 0.215 * S, L.plinthH + 0.036 * S, 0);
        chock.rotation.z = sx * 0.36;
        animGroup.add(chock);

        const rollerGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, L.rimW * 0.94, segSmall);
        rollerGeo.rotateX(Math.PI * 0.5);
        const roller = makeMesh(`showcase_cradle_roller_${tag}`, rollerGeo, matLip);
        roller.position.set(sx * 0.188 * S, L.plinthH + 0.072 * S, 0);
        animGroup.add(roller);
        rollerGeo.dispose();
    }

    const zRearMount = -L.halfW - 0.045 * S;
    const stanchionBase = makeMesh(
        'showcase_stanchion_base',
        makeRoundedBox(0.22 * S, 0.045 * S, 0.14 * S, 0.012 * S, 2, 2.5),
        matDarkMetal
    );
    stanchionBase.position.set(0, L.plinthH + 0.015 * S, zRearMount);
    animGroup.add(stanchionBase);

    const stanchionPost = markNamedPart(makeStrutBetween(
        'showcase_hub_stanchion',
        [0, L.plinthH + 0.02 * S, zRearMount],
        [0, L.wheelCenterY, zRearMount],
        [0.052 * S, 0.042 * S],
        matDarkMetal,
        { embed: 0.02 * S, radialSeg: segSmall, parent: animGroup }
    ));

    const axleSpindle = markNamedPart(makeStrutBetween(
        'showcase_axle_spindle',
        [0, L.wheelCenterY, zRearMount - 0.015 * S],
        [0, L.wheelCenterY, -L.halfW * 0.18],
        [0.046 * S, 0.038 * S],
        matLip,
        { embed: 0.02 * S, radialSeg: segSmall, parent: animGroup }
    ));

    // ---- 2. Rotating Forged Alloy Wheel Assembly (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wheelCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const barrelProfile = [
        [L.rBarrelInner, -L.halfW + 0.014 * S],
        [L.rOuter - 0.018 * S, -L.halfW],
        [L.rOuter, -L.halfW + 0.008 * S],
        [L.rOuter, -L.halfW + 0.028 * S],
        [L.rOuter - 0.026 * S, -L.halfW + 0.036 * S],
        [L.rOuter - 0.034 * S, -L.halfW * 0.25],
        [L.rOuter - 0.046 * S, L.halfW * 0.18],
        [L.rOuter - 0.028 * S, L.halfW - 0.052 * S],
        [L.rOuter, L.halfW - 0.032 * S],
        [L.rOuter, L.halfW - 0.006 * S],
        [L.rOuter - 0.014 * S, L.halfW],
        [L.rOuter - 0.036 * S, L.halfW - 0.006 * S],
        [L.rOuter - 0.046 * S, L.halfW - 0.042 * S],
        [L.rBarrelInner + 0.012 * S, L.halfW - 0.056 * S],
        [L.rBarrelInner, L.halfW * 0.15],
        [L.rBarrelInner, -L.halfW + 0.014 * S]
    ];
    const barrelGeo = makeLatheProfile(barrelProfile, segRadial, null, 38);
    barrelGeo.rotateX(Math.PI * 0.5);
    const rimBarrel = markNamedPart(makeMesh('rim_barrel', barrelGeo, matAlloy));
    corePivot.add(rimBarrel);

    const lipRingGeo = new THREE.TorusGeometry(L.rOuter - 0.013 * S, 0.012 * S, 10, segRadial);
    const lipRing = markNamedPart(makeMesh('rim_lip_ring', lipRingGeo, matLip));
    lipRing.position.set(0, 0, L.halfW - 0.006 * S);
    corePivot.add(lipRing);
    lipRingGeo.dispose();

    const innerAccentRingGeo = new THREE.TorusGeometry(L.rBarrelInner + 0.015 * S, 0.007 * S, 8, segRadial);
    const innerAccentRing = makeMesh('rim_lip_accent_ring', innerAccentRingGeo, matGlow, false);
    innerAccentRing.position.set(0, 0, L.halfW - 0.040 * S);
    corePivot.add(innerAccentRing);
    innerAccentRingGeo.dispose();

    const hubProfile = [
        [0, -L.halfW * 0.42],
        [L.rHub * 0.88, -L.halfW * 0.42],
        [L.rHub * 0.96, -L.halfW * 0.34],
        [L.rHub * 1.04, L.zHubFront - 0.024 * S],
        [L.rHub * 0.98, L.zHubFront + 0.008 * S],
        [L.rHub * 0.72, L.zHubFront + 0.012 * S],
        [L.rCap * 1.06, L.zHubFront - 0.010 * S],
        [L.rCap * 1.04, L.zHubFront + 0.014 * S],
        [0, L.zHubFront + 0.014 * S]
    ];
    const hubGeo = makeLatheProfile(hubProfile, segRadial, null, 36);
    hubGeo.rotateX(Math.PI * 0.5);
    const hubBoss = markNamedPart(makeMesh('rim_hub_boss', hubGeo, matAlloy));
    corePivot.add(hubBoss);

    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rCap, 0],
        [L.rCap, 0.014 * S],
        [L.rCap * 0.90, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(24, 16), null, 34);
    capGeo.rotateX(Math.PI * 0.5);
    const centerCap = markNamedPart(makeMesh('rim_center_cap', capGeo, matCarbon));
    centerCap.position.set(0, 0, L.zHubFront + 0.006 * S);
    corePivot.add(centerCap);

    const matCapDecal = makeCanvasDecal('mat_rim_cap_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E8EFF5';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * w * 0.26;
            const py = cy + Math.sin(a) * w * 0.26;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('rim_center_cap_emblem', centerCap, matCapDecal, [L.rCap * 1.62, L.rCap * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot
    });

    // Concave Forged Split Y-Spokes
    const zSpokeOuter = L.halfW - 0.048 * S;
    const zSpokeMid = L.zHubFront + (zSpokeOuter - L.zHubFront) * 0.46;
    const rFork = 0.215 * S;
    const rOuterEmbed = L.rBarrelInner + 0.022 * S;
    const branchSpread = (Math.PI / L.spokeCount) * 0.44;

    for (let i = 0; i < L.spokeCount; i++) {
        const theta = (i / L.spokeCount) * Math.PI * 2 + Math.PI * 0.5;
        const cT = Math.cos(theta);
        const sT = Math.sin(theta);

        const stemPts = [
            [cT * (L.rHub * 0.78), sT * (L.rHub * 0.78), L.zHubFront - 0.012 * S],
            [cT * (L.rHub * 1.15), sT * (L.rHub * 1.15), L.zHubFront + (zSpokeMid - L.zHubFront) * 0.35],
            [cT * rFork, sT * rFork, zSpokeMid]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.024 * S, 0.022 * S, 0.020 * S], 6, 8, {
            profile: 'rect', aspect: 1.45, normalHint: [0, 0, 1]
        });
        const stemMesh = makeMesh(`rim_spoke_stem_${i}`, stemGeo, matAlloy);
        corePivot.add(stemMesh);

        for (const sideSgn of [-1, 1]) {
            const aOut = theta + sideSgn * branchSpread;
            const aMid = theta + sideSgn * branchSpread * 0.55;
            const armPts = [
                [cT * (rFork - 0.012 * S), sT * (rFork - 0.012 * S), zSpokeMid],
                [Math.cos(aMid) * ((rFork + rOuterEmbed) * 0.52), Math.sin(aMid) * ((rFork + rOuterEmbed) * 0.52), (zSpokeMid + zSpokeOuter) * 0.52],
                [Math.cos(aOut) * rOuterEmbed, Math.sin(aOut) * rOuterEmbed, zSpokeOuter]
            ];
            const armGeo = makeTaperedTube(armPts, [0.017 * S, 0.015 * S, 0.014 * S], 6, 8, {
                profile: 'rect', aspect: 1.55, normalHint: [0, 0, 1]
            });
            const armMesh = makeMesh(`rim_spoke_arm_${i}_${sideSgn > 0 ? 'a' : 'b'}`, armGeo, matAlloy);
            corePivot.add(armMesh);
        }
    }

    // 5-Lug Forged Titanium Nuts & Anodized Conical Seats
    const lugSeatGeo = new THREE.CylinderGeometry(0.019 * S, 0.023 * S, 0.014 * S, 8);
    lugSeatGeo.rotateX(Math.PI * 0.5);
    const lugNutGeo = new THREE.CylinderGeometry(0.014 * S, 0.015 * S, 0.028 * S, 6);
    lugNutGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
        const lx = Math.cos(a) * L.rLug;
        const ly = Math.sin(a) * L.rLug;
        const seat = makeMesh(`rim_lug_seat_${i}`, lugSeatGeo, matCaliper);
        seat.position.set(lx, ly, L.zHubFront + 0.006 * S);
        const nut = makeMesh(`rim_lug_nut_${i}`, lugNutGeo, matLip);
        nut.position.set(lx, ly, L.zHubFront + 0.018 * S);
        corePivot.add(seat, nut);
    }
    lugSeatGeo.dispose();
    lugNutGeo.dispose();

    // Multipiece Forged Perimeter Bolts + Hero Asymmetric Valve Stem
    const rivetCount = L.spokeCount * 2;
    const rivetGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.016 * S, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < rivetCount; i++) {
        const a = (i / rivetCount) * Math.PI * 2;
        const rv = makeMesh(`rim_lip_bolt_${i}`, rivetGeo, matLip);
        rv.position.set(Math.cos(a) * (L.rBarrelInner + 0.022 * S), Math.sin(a) * (L.rBarrelInner + 0.022 * S), L.halfW - 0.036 * S);
        corePivot.add(rv);
    }
    rivetGeo.dispose();

    const valveAngle = -Math.PI * 0.32;
    const valveBase = [Math.cos(valveAngle) * (L.rBarrelInner + 0.014 * S), Math.sin(valveAngle) * (L.rBarrelInner + 0.014 * S), L.halfW - 0.044 * S];
    const valveTip = [Math.cos(valveAngle) * (L.rBarrelInner - 0.024 * S), Math.sin(valveAngle) * (L.rBarrelInner - 0.024 * S), L.halfW - 0.022 * S];
    makeStrutBetween('rim_valve_stem', valveBase, valveTip, [0.008 * S, 0.0065 * S], matCaliper, { embed: 0.008 * S, radialSeg: 8, parent: corePivot });

    // Rear Back-3/4 Forged Weight-Reduction Pockets & Balance Weight Strip
    const rearPocketGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const pock = makeMesh(`rim_rear_pocket_${i}`, rearPocketGeo, matDarkMetal);
        pock.position.set(Math.cos(a) * (L.rHub * 0.62), Math.sin(a) * (L.rHub * 0.62), -L.halfW * 0.42 - 0.004 * S);
        pock.rotation.z = a + Math.PI * 0.5;
        corePivot.add(pock);
    }
    rearPocketGeo.dispose();

    const balAngle = Math.PI * 0.78;
    const balWeight = makeMesh(
        'rim_balance_weight',
        makeRoundedBox(0.068 * S, 0.012 * S, 0.028 * S, 0.003 * S, 2, 2.4),
        matLip
    );
    balWeight.position.set(Math.cos(balAngle) * (L.rBarrelInner - 0.004 * S), Math.sin(balAngle) * (L.rBarrelInner - 0.004 * S), -L.halfW * 0.48);
    balWeight.rotation.z = balAngle - Math.PI * 0.5;
    corePivot.add(balWeight);

    // ---- 3. Optional Performance Brake Rotor & 6-Piston Monoblock Caliper ----
    if (hasBrakeAssembly) {
        const rotorDiscProfile = [
            [L.rRotorHat - 0.008 * S, -0.013 * S],
            [L.rRotorOuter, -0.013 * S],
            [L.rRotorOuter, 0.013 * S],
            [L.rRotorHat - 0.008 * S, 0.013 * S],
            [L.rRotorHat - 0.008 * S, -0.013 * S]
        ];
        const rotorDiscGeo = makeLatheProfile(rotorDiscProfile, segRadial, null, 38);
        rotorDiscGeo.rotateX(Math.PI * 0.5);
        const rotorDisc = markNamedPart(makeMesh('brake_rotor_disc', rotorDiscGeo, matRotor));
        rotorDisc.position.set(0, 0, L.zRotor);
        corePivot.add(rotorDisc);

        const rotorHatGeo = makeLatheProfile([
            [0, -0.022 * S],
            [L.rRotorHat, -0.022 * S],
            [L.rRotorHat, 0.022 * S],
            [L.rRotorHat * 0.86, 0.030 * S],
            [0, 0.030 * S]
        ], lodSeg(24, 16), null, 34);
        rotorHatGeo.rotateX(Math.PI * 0.5);
        const rotorHat = markNamedPart(makeMesh('brake_rotor_hat', rotorHatGeo, matDarkMetal));
        rotorHat.position.set(0, 0, L.zRotor);
        corePivot.add(rotorHat);

        const bobbinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.032 * S, 8);
        bobbinGeo.rotateX(Math.PI * 0.5);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const bob = makeMesh(`brake_rotor_bobbin_${i}`, bobbinGeo, matLip);
            bob.position.set(Math.cos(a) * L.rRotorHat, Math.sin(a) * L.rRotorHat, L.zRotor);
            corePivot.add(bob);
        }
        bobbinGeo.dispose();

        // Stationary 6-Piston Caliper mounted to animGroup at 2 o'clock (+X/+Y)
        const calAng = 0.36;
        const rCal = 0.288 * S;
        const calX = Math.cos(calAng) * rCal;
        const calY = L.wheelCenterY + Math.sin(calAng) * rCal;

        const caliperBody = markNamedPart(makeMesh(
            'brake_caliper_body',
            makeRoundedBox(0.105 * S, 0.235 * S, 0.092 * S, 0.024 * S, 3, 2.55),
            matCaliper
        ));
        caliperBody.position.set(calX, calY, L.zRotor);
        caliperBody.rotation.z = calAng;
        animGroup.add(caliperBody);

        const calRibGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.102 * S, 0.008 * S, 2, 2.5);
        for (let k = -1; k <= 1; k++) {
            const rib = makeMesh(`brake_caliper_rib_${k + 1}`, calRibGeo, matDarkMetal);
            const offR = k * 0.062 * S;
            rib.position.set(calX - Math.sin(calAng) * offR, calY + Math.cos(calAng) * offR, L.zRotor);
            rib.rotation.z = calAng;
            animGroup.add(rib);
        }
        calRibGeo.dispose();

        makeStrutBetween(
            'brake_caliper_bracket',
            [0, L.wheelCenterY, zRearMount + 0.01 * S],
            [calX - Math.cos(calAng) * 0.035 * S, calY - Math.sin(calAng) * 0.035 * S, L.zRotor - 0.025 * S],
            [0.024 * S, 0.020 * S],
            matDarkMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );

        const matCalDecal = makeCanvasDecal('mat_caliper_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('6-PISTON', w * 0.5, h * 0.66, w - 24);
        }, { width: 256, height: 96, roughness: 0.20, metalness: 0.05 });
        mountSurfaceDecal('brake_caliper_logo', caliperBody, matCalDecal, [0.068 * S, 0.165 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, rollDeg: 90, parent: animGroup
        });
    }

    // ---- 4. Standard Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.wheelCenterY + L.rOuter + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinth, stanchionPost, axleSpindle], { name: 'col_rim_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(corePivot, { name: 'col_rim_wheel', type: 'box', parentNode: corePivot, layer: 'prop' });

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