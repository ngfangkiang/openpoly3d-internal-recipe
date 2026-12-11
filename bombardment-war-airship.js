// Asset: bombardment_war_airship | Pack: military_tactics | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16A_wheeled_aircraft | Rig: wheeled_vehicle | Pivot: bottom-center

export const meta = {
    id: 'bombardment_war_airship',
    name: 'Bombardment War Airship',
    pack: 'military_tactics',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'turret_weapon', 'openable_bomb_bay'],
    sceneTags: ['airship', 'zeppelin', 'military', 'bomber', 'warship', 'stylized_hero'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ironclad_olive', options: ['ironclad_olive', 'crimson_baron', 'night_raider'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        envelopeLength: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        hasSideSponsons: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ironclad Dreadnought', values: { colorway: 'ironclad_olive', accentColor: '', envelopeLength: 6.4, hasSideSponsons: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Raider', values: { colorway: 'crimson_baron', accentColor: '', envelopeLength: 5.6, hasSideSponsons: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Bomber Open', values: { colorway: 'ironclad_olive', accentColor: '', envelopeLength: 7.4, hasSideSponsons: true, openAmount: 0.85, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Night Blitz', values: { colorway: 'night_raider', accentColor: '#FF9E2C', envelopeLength: 6.7, hasSideSponsons: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Scout', values: { colorway: 'crimson_baron', accentColor: '#00E5FF', envelopeLength: 6.1, hasSideSponsons: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ironclad_sky_dock_tower', 'flak_anti_air_battery', 'armored_supply_dirigible', 'sky_corsair_interceptor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeRecessedPanel,
        makeStrutBetween, buildElevatedTurret, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ironclad_olive', 'crimson_baron', 'night_raider'], 'ironclad_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const envelopeLength = clamp(options.envelopeLength, 5.6, 7.4, 6.4);
    const hasSideSponsons = options.hasSideSponsons !== undefined ? Boolean(options.hasSideSponsons) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, envelopeLength, hasSideSponsons, openAmount, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ironclad_olive: { env: '#6D7563', armor: '#4B5546', trim: '#2E333B', brass: '#D4A24C', steel: '#B4C0CC', stripe: '#C93B4B', glow: '#FF9E2C' },
        crimson_baron: { env: '#8F333E', armor: '#5D242C', trim: '#252932', brass: '#DFB054', steel: '#C2CCD6', stripe: '#E2C285', glow: '#FF9E2C' },
        night_raider: { env: '#353C4A', armor: '#262C38', trim: '#191D26', brass: '#B68A46', steel: '#8A96A6', stripe: '#2F6FD6', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ironclad_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const envLen = envelopeLength * S;
    const envHalfL = envLen * 0.5;
    const rEnv = 1.18 * S;
    const skidH = 0.14 * S;
    const cabinClearance = 0.36 * S;
    const gondolaH = 0.92 * S;
    const gondolaW = 1.24 * S;
    const gondolaL = envLen * 0.48;
    const gondolaBotY = cabinClearance;
    const gondolaTopY = gondolaBotY + gondolaH;
    const envCenterY = gondolaTopY + 0.42 * S + rEnv;
    const dorsalTopY = envCenterY + rEnv + 0.08 * S;

    const L = strictLayout({
        S, envLen, envHalfL, rEnv, skidH, cabinClearance,
        gondolaH, gondolaW, gondolaL, gondolaBotY, gondolaTopY,
        gondolaCenterY: gondolaBotY + gondolaH * 0.5,
        gondolaFrontZ: gondolaL * 0.52,
        gondolaRearZ: -gondolaL * 0.48,
        envCenterY, dorsalTopY,
        nacelleX: (gondolaW * 0.5 + 0.72 * S),
        nacelleY: gondolaTopY + 0.24 * S,
        nacelleZ: -0.45 * S,
        rNacelle: 0.28 * S,
        nacelleLen: 1.16 * S,
        rProp: 0.44 * S,
        bayW: 0.62 * S,
        bayL: 1.28 * S,
        bayZ: -0.22 * S,
        hasSideSponsons
    });

    const matEnvelope = makeMat('mat_airship_envelope', 'primary_surface', { color: pal.env, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_airship_armor', 'primary_surface', { color: pal.armor, roughness: 0.36, metalness: 0.24, microKind: 'panel_lines', hdrClearcoat: 0.35 });
    const matTrim = makeMat('mat_airship_trim', 'secondary_trim', { color: pal.trim, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.78 });
    const matBrass = makeMat('mat_airship_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matSteel = makeMat('mat_airship_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matProp = makeMat('mat_airship_prop', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z' });
    const matWood = makeMat('mat_airship_wood', 'wood_natural', { color: '#7D512D', roughness: 0.72, metalness: 0.03 });
    const matGlass = makeMat('mat_airship_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false });
    const matGlow = makeMat('mat_airship_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matBridgeGlow = makeMat('mat_airship_bridge_glow', 'emissive_core', {
        color: '#FFB85C', roughness: 0.18, metalness: 0.04,
        emissive: '#FFB85C', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FFB85C', dayEmissiveIntensity: 0.22, nightEmissive: '#FFB85C', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });
    const matBeaconPort = makeMat('mat_airship_beacon_l', 'emissive_core', {
        color: '#FF3B4B', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.25, nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });
    const matBeaconStbd = makeMat('mat_airship_beacon_r', 'emissive_core', {
        color: '#00E5FF', roughness: 0.14, metalness: 0.05,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.25, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.55, nightUseAccent: false
    });

    const decalHullMat = makeCanvasDecal('decal_airship_livery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(24, h * 0.36, w - 48, h * 0.28);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(24, h * 0.33, w - 48, h * 0.04);
        ctx.fillRect(24, h * 0.63, w - 48, h * 0.04);
        ctx.beginPath();
        ctx.arc(w * 0.26, h * 0.50, h * 0.24, 0, Math.PI * 2);
        ctx.fillStyle = '#252932';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('B-07', w * 0.66, h * 0.51, w * 0.48);
    }, { width: 512, height: 256, roughness: 0.58, metalness: 0.08 });

    const decalFinMat = makeCanvasDecal('decal_airship_fin', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.beginPath();
        ctx.moveTo(w * 0.15, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.85, h * 0.72);
        ctx.lineTo(w * 0.68, h * 0.72);
        ctx.lineTo(w * 0.50, h * 0.46);
        ctx.lineTo(w * 0.32, h * 0.72);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('07', w * 0.50, h * 0.82, w * 0.56);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.08 });

    const decalHudMat = makeCanvasDecal('decal_airship_hud', (ctx, w, h) => {
        ctx.fillStyle = '#121820';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.52, h * 0.30, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('ALT 1200M', w * 0.54, h * 0.36, w * 0.40);
        ctx.fillText('ORD READY', w * 0.54, h * 0.68, w * 0.40);
    }, { width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.06, dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ironclad_olive;
        const gx = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airship_envelope) matByName.mat_airship_envelope.color.set(p.env);
        if (matByName.mat_airship_armor) matByName.mat_airship_armor.color.set(p.armor);
        if (matByName.mat_airship_trim) matByName.mat_airship_trim.color.set(p.trim);
        if (matByName.mat_airship_brass) matByName.mat_airship_brass.color.set(p.brass);
        if (matByName.mat_airship_prop) matByName.mat_airship_prop.color.set(p.brass);
        if (matByName.mat_airship_steel) matByName.mat_airship_steel.color.set(p.steel);
        if (matByName.mat_airship_glow) {
            matByName.mat_airship_glow.color.set(gx);
            setDayEmissive(matByName.mat_airship_glow, gx, 0.30);
            setNightEmissive(matByName.mat_airship_glow, gx, 1.65);
        }
    });

    const fuselagePivot = markNamedPart(mountPivotAtLocal('fuselage_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-8, 8], z: [-10, 10] }
    }));

    // 1. Primary Dirigible Envelope (watertight lathe rotated +Y -> +Z)
    const evalEnvRadius = (z) => {
        const u = clamp((z + L.envHalfL) / L.envLen, 0, 1, 0.5);
        const bulge = Math.sin(Math.pow(u, 0.78) * Math.PI);
        return Math.max(0.01, L.rEnv * Math.pow(Math.max(0, bulge), 0.72));
    };
    const envPts = [[0, -L.envHalfL]];
    const envSteps = 20;
    for (let i = 1; i < envSteps; i++) {
        const z = -L.envHalfL + (L.envLen * i) / envSteps;
        envPts.push([evalEnvRadius(z), z]);
    }
    envPts.push([0, L.envHalfL]);
    const envGeo = makeLatheProfile(envPts, 18, [1.0, 1.0, 0.92]);
    envGeo.rotateX(Math.PI * 0.5);
    const envelopeMesh = markNamedPart(makeMesh('envelope_hull', envGeo, matEnvelope));
    envelopeMesh.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(envelopeMesh);
    envGeo.dispose();

    // Armored nose cone & mooring spike (+Z)
    const nosePts = [
        [0, L.envHalfL * 0.76],
        [evalEnvRadius(L.envHalfL * 0.76) * 1.025, L.envHalfL * 0.76],
        [evalEnvRadius(L.envHalfL * 0.88) * 1.03, L.envHalfL * 0.88],
        [evalEnvRadius(L.envHalfL * 0.96) * 1.04, L.envHalfL * 0.96],
        [0, L.envHalfL + 0.04 * S]
    ];
    const noseGeo = makeLatheProfile(nosePts, 16, [1.0, 1.0, 0.92]);
    noseGeo.rotateX(Math.PI * 0.5);
    const noseCap = makeMesh('nose_armor_cap', noseGeo, matArmor);
    noseCap.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(noseCap);
    noseGeo.dispose();

    const spikeGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.072 * S, 0.14 * S], [0.028 * S, 0.42 * S], [0, 0.48 * S]], 10);
    spikeGeo.rotateX(Math.PI * 0.5);
    const noseSpike = makeMesh('nose_mooring_spike', spikeGeo, matBrass);
    noseSpike.position.set(0, L.envCenterY, L.envHalfL - 0.02 * S);
    fuselagePivot.add(noseSpike);
    spikeGeo.dispose();

    // Tail cone armor cap (-Z)
    const tailCapGeo = makeLatheProfile([[0, -0.34 * S], [0.22 * S, -0.18 * S], [0.36 * S, 0], [0, 0]], 12);
    tailCapGeo.rotateX(Math.PI * 0.5);
    const tailCap = makeMesh('tail_armor_cap', tailCapGeo, matArmor);
    tailCap.position.set(0, L.envCenterY, -L.envHalfL + 0.24 * S);
    fuselagePivot.add(tailCap);
    tailCapGeo.dispose();

    // 4 Armored Hull Harness Bands & Chunky Brass Buckles
    const bandFracs = [-0.52, -0.16, 0.20, 0.54];
    for (let i = 0; i < bandFracs.length; i++) {
        const bz = bandFracs[i] * L.envHalfL;
        const rBand = evalEnvRadius(bz) + 0.032 * S;
        const bandGeo = new THREE.TorusGeometry(rBand, 0.042 * S, 6, 20);
        bandGeo.scale(1.0, 0.92, 1.0);
        const band = makeMesh(`envelope_band_${i}`, bandGeo, i % 2 === 0 ? matArmor : matTrim);
        band.position.set(0, L.envCenterY, bz);
        fuselagePivot.add(band);
        bandGeo.dispose();

        for (const sgn of [-1, 1]) {
            const buckle = makeMesh(`band_buckle_${i}_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.16 * S, 0.12 * S, 0.014 * S, 2, 2.4), matBrass);
            buckle.position.set(sgn * (rBand + 0.01 * S), L.envCenterY - 0.12 * S, bz);
            fuselagePivot.add(buckle);
        }
    }

    // Dorsal Armored Spine Keel + Catwalk + Hatches (Top-Down Detail)
    const spinePath = [
        [0, L.envCenterY + L.rEnv * 0.72, -L.envHalfL * 0.74],
        [0, L.envCenterY + L.rEnv * 0.92, -L.envHalfL * 0.22],
        [0, L.envCenterY + L.rEnv * 0.92, L.envHalfL * 0.28],
        [0, L.envCenterY + L.rEnv * 0.76, L.envHalfL * 0.68]
    ];
    const spineGeo = makeLoftSurface(spinePath, [
        { t: 0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.22 * S },
        { t: 0.35, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.40 * S },
        { t: 0.70, profile: 'd_trim', scaleX: 0.20 * S, scaleY: 0.38 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.12 * S, scaleY: 0.22 * S }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
    fuselagePivot.add(markNamedPart(makeMesh('dorsal_spine_keel', spineGeo, matArmor)));
    spineGeo.dispose();

    const catwalk = makeMesh('dorsal_catwalk', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.06 * S, L.envLen * 0.42, 0.012 * S, 2, 2.4)), matTrim);
    catwalk.position.set(0, L.dorsalTopY - 0.06 * S, 0.05 * S);
    fuselagePivot.add(catwalk);

    for (const [idx, hz] of [[-0.85 * S], [1.18 * S]].map((v, k) => [k, v[0]])) {
        const hatchGeo = makeLatheProfile([[0, 0], [0.20 * S, 0], [0.20 * S, 0.07 * S], [0.15 * S, 0.11 * S], [0, 0.11 * S]], 10);
        const hatch = makeMesh(`dorsal_hatch_${idx}`, hatchGeo, matBrass);
        hatch.position.set(0, L.dorsalTopY - 0.05 * S, hz);
        fuselagePivot.add(hatch);
        hatchGeo.dispose();
    }

    // 2. Dorsal Flak Bombardment Turret (buildElevatedTurret)
    const turret = buildElevatedTurret(fuselagePivot, {
        scale: S, baseY: L.dorsalTopY - 0.04 * S, turretZ: 0.22 * S,
        pivotName: 'turret_pivot', maxDepressDeg: 10, barrelOffsetZ: 0.16 * S,
        trunnionHeight: 0.22 * S, cradleHalfW: 0.19 * S, recoilStroke: 0.14 * S
    }, { frame: matTrim, trim: matBrass, armor: matArmor });

    const receiverW = Math.min(0.32 * S, turret.cradleInnerHalfW * 1.85);
    const gunReceiver = markNamedPart(makeMesh('turret_receiver', bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.22 * S, 0.42 * S, 0.025 * S, 2, 2.4)), matArmor));
    gunReceiver.position.set(0, 0.02 * S, 0.04 * S);
    turret.barrelPitch.add(gunReceiver);

    const gunShield = makeMesh('turret_gun_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.30 * S, 0.06 * S, 0.016 * S, 2, 2.4)), matArmor);
    gunShield.position.set(0, 0.06 * S, 0.24 * S);
    gunShield.rotation.x = -0.18;
    turret.barrelPitch.add(gunShield);

    const drumGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.14 * S], [0.10 * S, 0.16 * S], [0, 0.16 * S]], 12);
    const ammoDrum = makeMesh('turret_ammo_drum', drumGeo, matBrass);
    ammoDrum.rotation.z = -Math.PI * 0.5;
    ammoDrum.position.set(receiverW * 0.5 - 0.01 * S, 0.02 * S, -0.02 * S);
    turret.barrelPitch.add(ammoDrum);
    drumGeo.dispose();

    const barrelGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.042 * S, 0.22 * S], [0.032 * S, 0.72 * S], [0.048 * S, 0.76 * S], [0.048 * S, 0.84 * S], [0, 0.84 * S]], 10);
    barrelGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const brl = makeMesh(`turret_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matSteel);
        brl.position.set(sgn * 0.085 * S, 0.02 * S, 0.08 * S);
        turret.recoilPivot.add(brl);
    }
    barrelGeo.dispose();
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, 0.92 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    // 3. Cruciform Tail Empennage + Articulated Rudder
    const finZ = -L.envHalfL * 0.66;
    const finSpan = 1.05 * S;
    const finChordRoot = 1.24 * S;
    const finChordTip = 0.68 * S;
    const rTailEnv = evalEnvRadius(finZ);

    const vFinGeo = makeLoftSurface(
        [[0, rTailEnv * 0.74, finZ], [0, rTailEnv * 0.74 + finSpan, finZ - 0.28 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.11 * S, chord: finChordRoot },
            { t: 1, profile: 'airfoil', thickness: 0.06 * S, chord: finChordTip }
        ],
        { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const tailFinTop = markNamedPart(makeMesh('tail_fin_top', vFinGeo, matArmor));
    tailFinTop.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(tailFinTop);

    const vFinBotGeo = makeLoftSurface(
        [[0, -rTailEnv * 0.74, finZ], [0, -(rTailEnv * 0.74 + finSpan * 0.80), finZ - 0.24 * S]],
        [
            { t: 0, profile: 'airfoil', thickness: 0.10 * S, chord: finChordRoot * 0.92 },
            { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: finChordTip * 0.85 }
        ],
        { tubularSeg: 6, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );
    const tailFinBot = makeMesh('tail_fin_bot', vFinBotGeo, matArmor);
    tailFinBot.position.set(0, L.envCenterY, 0);
    fuselagePivot.add(tailFinBot);
    vFinGeo.dispose();
    vFinBotGeo.dispose();

    const rudderPivot = markNamedPart(mountPivotAtLocal('rudder_pivot', fuselagePivot, [0, L.envCenterY + rTailEnv * 0.78 + finSpan * 0.45, finZ - finChordRoot * 0.48], {
        role: 'flight_rudder', axes: ['y'], limitsDeg: { y: [-28, 28] }
    }));
    const rudderBlade = makeMesh('rudder_blade', bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, finSpan * 0.84, 0.34 * S, 0.014 * S, 2, 2.4)), matBrass);
    rudderBlade.position.set(0, 0, -0.14 * S);
    rudderPivot.add(rudderBlade);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hFinGeo = makeLoftSurface(
            [[sgn * rTailEnv * 0.76, 0, finZ], [sgn * (rTailEnv * 0.76 + finSpan), 0, finZ - 0.26 * S]],
            [
                { t: 0, profile: 'airfoil', thickness: 0.10 * S, chord: finChordRoot },
                { t: 1, profile: 'airfoil', thickness: 0.055 * S, chord: finChordTip }
            ],
            { tubularSeg: 6, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] }
        );
        const hFin = makeMesh(`tail_fin_${tag}`, hFinGeo, matArmor);
        hFin.position.set(0, L.envCenterY, 0);
        fuselagePivot.add(hFin);
        hFinGeo.dispose();

        makeStrutBetween(
            `tail_brace_top_${tag}`,
            [sgn * (rTailEnv * 0.76 + finSpan * 0.55), L.envCenterY, finZ - 0.12 * S],
            [0, L.envCenterY + rTailEnv * 0.74 + finSpan * 0.58, finZ - 0.14 * S],
            0.026 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot }
        );
        makeStrutBetween(
            `tail_brace_bot_${tag}`,
            [sgn * (rTailEnv * 0.76 + finSpan * 0.55), L.envCenterY, finZ - 0.12 * S],
            [0, L.envCenterY - (rTailEnv * 0.74 + finSpan * 0.48), finZ - 0.12 * S],
            0.026 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot }
        );
    }

    // 4. Armored Underslung Gondola, Rigging Struts & Landing Skids
    const gondolaHull = markNamedPart(makeMesh('gondola_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW, L.gondolaH * 0.62, L.gondolaL, 0.06 * S, 2, 2.3, 1.08)), matArmor));
    gondolaHull.position.set(0, L.gondolaBotY + L.gondolaH * 0.31, 0);
    fuselagePivot.add(gondolaHull);

    const gondolaBelt = makeMesh('gondola_armor_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW + 0.06 * S, 0.14 * S, L.gondolaL * 0.94, 0.02 * S, 2, 2.5)), matBrass);
    gondolaBelt.position.set(0, L.gondolaBotY + L.gondolaH * 0.56, 0);
    fuselagePivot.add(gondolaBelt);

    const gondolaRoof = makeMesh('gondola_upper_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.92, L.gondolaH * 0.38, L.gondolaL * 0.66, 0.05 * S, 2, 2.3)), matTrim);
    gondolaRoof.position.set(0, L.gondolaBotY + L.gondolaH * 0.78, -L.gondolaL * 0.16);
    fuselagePivot.add(gondolaRoof);

    // Fore & Aft Neck Pylons + 6 Angled Steel Rigging Struts (Zero Floating)
    for (const [tag, pz] of [['fwd', L.gondolaL * 0.24], ['aft', -L.gondolaL * 0.26]]) {
        const pylon = makeMesh(`gondola_pylon_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.44, 0.62 * S, 0.44 * S, 0.04 * S, 2, 2.4)), matTrim);
        pylon.position.set(0, L.gondolaTopY + 0.24 * S, pz);
        fuselagePivot.add(pylon);
    }
    const rigZs = [-L.gondolaL * 0.38, 0.0, L.gondolaL * 0.36];
    for (let i = 0; i < rigZs.length; i++) {
        const rz = rigZs[i];
        const rHere = evalEnvRadius(rz);
        for (const sgn of [-1, 1]) {
            makeStrutBetween(
                `rigging_strut_${i}_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.gondolaW * 0.44, L.gondolaTopY - 0.04 * S, rz],
                [sgn * rHere * 0.72, L.envCenterY - rHere * 0.54, rz],
                0.036 * S, matSteel, { embed: 0.04 * S, parent: fuselagePivot }
            );
        }
    }

    // Bottom Armored Landing Skids (grounding at y = 0)
    const skidX = L.gondolaW * 0.42;
    const skidLen = L.gondolaL * 0.86;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skid = makeMesh(`landing_skid_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.skidH, skidLen, 0.03 * S, 2, 2.4)), matTrim);
        skid.position.set(sgn * skidX, L.skidH * 0.5, 0);
        fuselagePivot.add(skid);

        for (const [si, sz] of [[0, skidLen * 0.34], [1, -skidLen * 0.34]]) {
            makeStrutBetween(
                `skid_strut_${tag}_${si}`,
                [sgn * skidX, L.skidH * 0.8, sz],
                [sgn * (skidX - 0.06 * S), L.gondolaBotY + 0.06 * S, sz],
                0.038 * S, matBrass, { embed: 0.03 * S, parent: fuselagePivot }
            );
        }
    }

    // 5. Open-Pillar 3-Sided Glazed Wheelhouse Bridge (+Z front of gondola)
    const brFrontZ = L.gondolaFrontZ - 0.04 * S;
    const brRearZ = L.gondolaL * 0.16;
    const brMidZ = (brFrontZ + brRearZ) * 0.5;
    const brDepth = brFrontZ - brRearZ;
    const brHalfW = L.gondolaW * 0.46;
    const brBotY = L.gondolaBotY + L.gondolaH * 0.58;
    const brTopY = L.gondolaTopY + 0.04 * S;
    const brH = brTopY - brBotY;

    const bridgeRoof = makeMesh('bridge_roof_brow', bakeConvexEdgeHighlight(makeRoundedBox(L.gondolaW * 0.98, 0.10 * S, brDepth + 0.16 * S, 0.022 * S, 2, 2.4)), matArmor);
    bridgeRoof.position.set(0, brTopY + 0.02 * S, brMidZ + 0.04 * S);
    fuselagePivot.add(bridgeRoof);

    for (const [px, pz, idx] of [
        [brHalfW - 0.04 * S, brFrontZ - 0.04 * S, 'fl'],
        [-brHalfW + 0.04 * S, brFrontZ - 0.04 * S, 'fr'],
        [brHalfW - 0.04 * S, brRearZ + 0.04 * S, 'rl'],
        [-brHalfW + 0.04 * S, brRearZ + 0.04 * S, 'rr']
    ]) {
        const pillar = makeMesh(`bridge_pillar_${idx}`, makeRoundedBox(0.068 * S, brH + 0.04 * S, 0.068 * S, 0.012 * S, 1, 2.4), matBrass);
        pillar.position.set(px, brBotY + brH * 0.5, pz);
        fuselagePivot.add(pillar);
    }

    const frontGlass = makeMesh('bridge_glass_front', makeRoundedBox(brHalfW * 1.84, brH * 0.86, 0.024 * S, 0.006 * S, 1, 2.6), matGlass, false);
    frontGlass.userData.aoOccluder = false;
    frontGlass.position.set(0, brBotY + brH * 0.5, brFrontZ - 0.04 * S);
    fuselagePivot.add(frontGlass);

    for (const sgn of [-1, 1]) {
        const sideGlass = makeMesh(`bridge_glass_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, brH * 0.86, brDepth * 0.86, 0.006 * S, 1, 2.6), matGlass, false);
        sideGlass.userData.aoOccluder = false;
        sideGlass.position.set(sgn * (brHalfW - 0.04 * S), brBotY + brH * 0.5, brMidZ);
        fuselagePivot.add(sideGlass);
    }

    // Bridge Interior Console, Ship's Helm Wheel & Warm Glow Bulkhead
    const helmConsole = makeMesh('bridge_helm_console', makeRoundedBox(brHalfW * 1.32, 0.24 * S, 0.26 * S, 0.02 * S, 2, 2.4), matWood);
    helmConsole.position.set(0, brBotY + 0.08 * S, brFrontZ - 0.24 * S);
    fuselagePivot.add(helmConsole);
    mountSurfaceDecal('decal_bridge_hud', helmConsole, decalHudMat, [brHalfW * 0.96, 0.16 * S], { face: '+y', surfaceOffset: 0.0045 });

    const helmWheelGeo = new THREE.TorusGeometry(0.11 * S, 0.018 * S, 6, 12);
    const helmWheel = makeMesh('bridge_helm_wheel', helmWheelGeo, matBrass);
    helmWheel.position.set(0, brBotY + 0.22 * S, brFrontZ - 0.36 * S);
    helmWheel.rotation.x = -0.35;
    fuselagePivot.add(helmWheel);
    helmWheelGeo.dispose();

    const bridgeGlowPanel = makeMesh('bridge_interior_glow', makeRoundedBox(brHalfW * 1.44, brH * 0.62, 0.03 * S, 0.008 * S, 1, 2.6), matBridgeGlow, false);
    bridgeGlowPanel.position.set(0, brBotY + brH * 0.52, brRearZ + 0.06 * S);
    fuselagePivot.add(bridgeGlowPanel);

    addSocket('driver_seat', fuselagePivot, [0, brBotY + 0.02 * S, brMidZ - 0.14 * S], [0, 0, 0], { accepts: ['character_driver'] });

    // 6. Ventral Bomb Bay with Articulated Clamshell Doors + Suspended Aerial Bombs
    const bayFrame = makeMesh('bomb_bay_frame', makeRecessedPanel(L.bayW + 0.14 * S, 0.14 * S, L.bayL + 0.14 * S, 0.07 * S, 0.10 * S, 0.012 * S, { upAxis: '-y' }), matTrim);
    bayFrame.position.set(0, L.gondolaBotY + 0.02 * S, L.bayZ);
    fuselagePivot.add(bayFrame);

    const openRad = openAmount * (Math.PI * 0.42);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bayPivot = markNamedPart(mountPivotAtLocal(`bomb_bay_door_${tag}_pivot`, fuselagePivot, [sgn * L.bayW * 0.5, L.gondolaBotY - 0.01 * S, L.bayZ], {
            role: 'bomb_bay_door', axes: ['z'], limitsDeg: { z: sgn > 0 ? [0, 82] : [-82, 0] }, defaultOpenRatio: openAmount
        }));
        const bayOffset = makeOffsetGroup(bayPivot, `bomb_bay_door_${tag}_offset`, { rot: [0, 0, sgn * openRad] });
        const doorLeaf = makeMesh(`bomb_bay_door_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.48, 0.048 * S, L.bayL * 0.96, 0.01 * S, 2, 2.4)), matArmor);
        doorLeaf.position.set(-sgn * L.bayW * 0.25, -0.02 * S, 0);
        bayOffset.add(doorLeaf);
    }

    const bombGeo = makeLatheProfile([[0, -0.26 * S], [0.06 * S, -0.20 * S], [0.095 * S, -0.04 * S], [0.095 * S, 0.10 * S], [0.055 * S, 0.22 * S], [0, 0.26 * S]], 10);
    bombGeo.rotateX(Math.PI * 0.5);
    const bombRingGeo = new THREE.TorusGeometry(0.078 * S, 0.014 * S, 6, 10);
    for (let i = 0; i < 3; i++) {
        const bz = L.bayZ + (i - 1) * 0.38 * S;
        const bomb = makeMesh(`aerial_bomb_${i}`, bombGeo, matTrim);
        bomb.position.set(0, L.gondolaBotY + 0.04 * S - openAmount * 0.04 * S, bz);
        fuselagePivot.add(bomb);
        const finRing = makeMesh(`aerial_bomb_fin_${i}`, bombRingGeo, matBrass);
        finRing.position.set(0, L.gondolaBotY + 0.04 * S - openAmount * 0.04 * S, bz - 0.20 * S);
        fuselagePivot.add(finRing);
    }
    bombGeo.dispose();
    bombRingGeo.dispose();

    // 7. Outrigger Engine Nacelles & Articulated Spinning Propellers
    const nacelleGeo = makeLatheProfile([
        [0, -L.nacelleLen * 0.5],
        [L.rNacelle * 0.62, -L.nacelleLen * 0.46],
        [L.rNacelle, -L.nacelleLen * 0.16],
        [L.rNacelle, L.nacelleLen * 0.24],
        [L.rNacelle * 0.68, L.nacelleLen * 0.46],
        [0, L.nacelleLen * 0.5]
    ], 14);
    nacelleGeo.rotateX(Math.PI * 0.5);
    const propHubGeo = makeLatheProfile([[0, -0.08 * S], [0.078 * S, -0.04 * S], [0.082 * S, 0.04 * S], [0, 0.14 * S]], 10);
    propHubGeo.rotateX(Math.PI * 0.5);
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.rProp, 0.022 * S, 0.008 * S, 1, 2.4));
    const exhaustRingGeo = new THREE.TorusGeometry(L.rNacelle * 0.56, 0.034 * S, 6, 14);

    for (const [idx, sgn] of [[1, 1], [2, -1]]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const nx = sgn * L.nacelleX;
        const nac = markNamedPart(makeMesh(`engine_nacelle_${tag}`, nacelleGeo, matArmor));
        nac.position.set(nx, L.nacelleY, L.nacelleZ);
        fuselagePivot.add(nac);

        const intake = makeMesh(`nacelle_intake_${tag}`, makeRecessedPanel(0.08 * S, 0.20 * S, 0.44 * S, 0.02 * S, 0.04 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        intake.position.set(nx + sgn * (L.rNacelle - 0.02 * S), L.nacelleY, L.nacelleZ + 0.04 * S);
        fuselagePivot.add(intake);

        const exGlow = makeMesh(`nacelle_exhaust_${tag}`, exhaustRingGeo, matGlow, false);
        exGlow.position.set(nx, L.nacelleY, L.nacelleZ - L.nacelleLen * 0.46);
        fuselagePivot.add(exGlow);
        addSocket(`thruster_fx_${idx}`, fuselagePivot, [nx, L.nacelleY, L.nacelleZ - L.nacelleLen * 0.52], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

        const beacon = makeMesh(`nav_beacon_${tag}`, makeRoundedBox(0.07 * S, 0.07 * S, 0.09 * S, 0.02 * S, 1, 2.4), sgn > 0 ? matBeaconPort : matBeaconStbd, false);
        beacon.position.set(nx + sgn * (L.rNacelle + 0.02 * S), L.nacelleY + 0.14 * S, L.nacelleZ + 0.24 * S);
        fuselagePivot.add(beacon);

        // Outrigger Pylon + Upper/Lower Bracing Struts
        makeStrutBetween(`nacelle_pylon_${tag}`, [sgn * L.gondolaW * 0.44, L.gondolaTopY - 0.08 * S, L.nacelleZ], [nx - sgn * 0.08 * S, L.nacelleY, L.nacelleZ], 0.068 * S, matArmor, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`nacelle_brace_top_${tag}`, [sgn * evalEnvRadius(L.nacelleZ) * 0.84, L.envCenterY - 0.26 * S, L.nacelleZ], [nx, L.nacelleY + L.rNacelle * 0.65, L.nacelleZ], 0.036 * S, matSteel, { embed: 0.04 * S, parent: fuselagePivot });
        makeStrutBetween(`nacelle_brace_bot_${tag}`, [sgn * L.gondolaW * 0.42, L.gondolaBotY + 0.18 * S, L.nacelleZ + 0.14 * S], [nx, L.nacelleY - L.rNacelle * 0.65, L.nacelleZ + 0.08 * S], 0.032 * S, matTrim, { embed: 0.04 * S, parent: fuselagePivot });

        // Articulated Spinning Propeller (Pivot at Axis, Meshes Centered at [0,0,0])
        const rotorPivot = markNamedPart(mountPivotAtLocal(`rotor_${tag}_pivot`, fuselagePivot, [nx, L.nacelleY, L.nacelleZ + L.nacelleLen * 0.52], {
            role: 'rotor_spin', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 180, spinAxis: 'z' }
        }));
        rotorPivot.add(makeMesh(`prop_hub_${tag}`, propHubGeo, matProp));
        for (let b = 0; b < 4; b++) {
            const ang = (b * Math.PI) * 0.5;
            const bladeHolder = new THREE.Group();
            bladeHolder.rotation.z = ang;
            const blade = makeMesh(`prop_blade_${tag}_${b}`, bladeGeo, matProp);
            blade.position.set(0, L.rProp * 0.52, 0);
            blade.rotation.y = 0.26 * sgn;
            bladeHolder.add(blade);
            rotorPivot.add(bladeHolder);
        }
    }
    nacelleGeo.dispose();
    propHubGeo.dispose();
    bladeGeo.dispose();
    exhaustRingGeo.dispose();

    // 8. Structure Knob: Armored Broadside Sponsons & Wing Drop-Bombs
    if (L.hasSideSponsons) {
        const sponsonGunGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.038 * S, 0.34 * S], [0.052 * S, 0.38 * S], [0, 0.38 * S]], 10);
        sponsonGunGeo.rotateX(Math.PI * 0.5);
        const sideBombGeo = makeLatheProfile([[0, -0.22 * S], [0.075 * S, -0.08 * S], [0.075 * S, 0.10 * S], [0, 0.22 * S]], 10);
        sideBombGeo.rotateX(Math.PI * 0.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.gondolaW * 0.5 + 0.22 * S);
            const sy = L.gondolaBotY + L.gondolaH * 0.42;
            const sponson = markNamedPart(makeMesh(`broadside_sponson_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.36 * S, 0.92 * S, 0.04 * S, 2, 2.4)), matArmor));
            sponson.position.set(sx, sy, 0.16 * S);
            fuselagePivot.add(sponson);

            for (const [gi, gz] of [[0, 0.34 * S], [1, -0.02 * S]]) {
                const gun = makeMesh(`broadside_cannon_${tag}_${gi}`, sponsonGunGeo, matSteel);
                gun.rotation.y = sgn * (Math.PI * 0.5);
                gun.position.set(sx + sgn * 0.18 * S, sy + 0.02 * S, gz);
                fuselagePivot.add(gun);
            }

            const sideBomb = makeMesh(`sponson_drop_bomb_${tag}`, sideBombGeo, matBrass);
            sideBomb.position.set(sx + sgn * 0.04 * S, sy - 0.24 * S, 0.16 * S);
            fuselagePivot.add(sideBomb);
        }
        sponsonGunGeo.dispose();
        sideBombGeo.dispose();
    }

    // 9. Hero Asymmetry: Port Aft Radio Mast, Starboard Bow Searchlight & Port Boarding Winch
    const mastZ = L.gondolaRearZ + 0.28 * S;
    const mastX = L.gondolaW * 0.38;
    makeStrutBetween('radio_mast_l', [mastX, L.gondolaTopY - 0.04 * S, mastZ], [mastX + 0.14 * S, L.gondolaTopY + 0.86 * S, mastZ - 0.12 * S], [0.026 * S, 0.012 * S], matBrass, { embed: 0.03 * S, parent: fuselagePivot });
    const dipole = makeMesh('radio_dipole_l', makeRoundedBox(0.03 * S, 0.03 * S, 0.42 * S, 0.008 * S, 1, 2.4), matSteel);
    dipole.position.set(mastX + 0.14 * S, L.gondolaTopY + 0.78 * S, mastZ - 0.12 * S);
    fuselagePivot.add(dipole);

    const slX = -(brHalfW + 0.12 * S);
    const slY = brBotY + 0.08 * S;
    const slZ = brFrontZ - 0.06 * S;
    makeStrutBetween('searchlight_bracket_r', [-brHalfW + 0.04 * S, slY - 0.06 * S, slZ - 0.06 * S], [slX, slY, slZ], 0.028 * S, matTrim, { embed: 0.03 * S, parent: fuselagePivot });
    const slHousingGeo = makeLatheProfile([[0, -0.14 * S], [0.11 * S, -0.10 * S], [0.14 * S, 0.10 * S], [0, 0.10 * S]], 12);
    slHousingGeo.rotateX(Math.PI * 0.5);
    const slHousing = makeMesh('searchlight_housing_r', slHousingGeo, matBrass);
    slHousing.position.set(slX, slY, slZ);
    fuselagePivot.add(slHousing);
    slHousingGeo.dispose();
    const slLens = makeMesh('searchlight_lens_r', makeRoundedBox(0.20 * S, 0.20 * S, 0.03 * S, 0.08 * S, 2, 2.4), matGlow, false);
    slLens.position.set(slX, slY, slZ + 0.11 * S);
    fuselagePivot.add(slLens);

    const winchArm = makeMesh('boarding_winch_arm_l', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, 0.58 * S, 0.016 * S, 2, 2.4)), matBrass);
    winchArm.position.set(L.gondolaW * 0.5 + 0.04 * S, L.gondolaTopY - 0.08 * S, L.gondolaRearZ + 0.56 * S);
    fuselagePivot.add(winchArm);

    // 10. 512px Livery Decals on Envelope Flanks & Dorsal Vertical Fin
    mountSurfaceDecal('decal_hull_l', envelopeMesh, decalHullMat, [1.56 * S, 0.72 * S], { face: '+x', surfaceOffset: 0.006, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_hull_r', envelopeMesh, decalHullMat, [1.56 * S, 0.72 * S], { face: '-x', surfaceOffset: 0.006, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_fin_l', tailFinTop, decalFinMat, [0.54 * S, 0.54 * S], { face: '+x', offsetUV: [0.06 * S, 0.02 * S], surfaceOffset: 0.006, conformToSurface: 'auto' });
    mountSurfaceDecal('decal_fin_r', tailFinTop, decalFinMat, [0.54 * S, 0.54 * S], { face: '-x', offsetUV: [-0.06 * S, 0.02 * S], surfaceOffset: 0.006, conformToSurface: 'auto' });

    // 11. Analytical Colliders (3 primitives, layer: 'vehicle')
    addCollider({
        name: 'col_envelope', type: 'box', parentNode: fuselagePivot,
        center: [0, L.envCenterY, 0], halfExtents: [L.rEnv * 1.02, L.rEnv * 0.96, L.envHalfL * 0.96], layer: 'vehicle'
    });
    addCollider({
        name: 'col_gondola', type: 'box', parentNode: fuselagePivot,
        center: [0, L.gondolaCenterY, 0], halfExtents: [L.gondolaW * 0.56, L.gondolaH * 0.65, L.gondolaL * 0.54], layer: 'vehicle'
    });
    addCollider({
        name: 'col_nacelles', type: 'box', parentNode: fuselagePivot,
        center: [0, L.nacelleY, L.nacelleZ], halfExtents: [L.nacelleX + L.rNacelle, L.rNacelle * 1.2, L.nacelleLen * 0.56], layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            envelopeLength: Number(L.envLen.toFixed(4)),
            cabinClearance: Number(L.cabinClearance.toFixed(4))
        }
    });
}