// Asset: bore_sight_laser | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Precision optical laser bore-sighting calibration instrument on a benchtop cradle plinth
// Features machined collimator barrel, knurled rotary tail-cap, micro windage/elevation turrets & brass caliber arbors

export const meta = {
    id: 'bore_sight_laser',
    name: 'Precision Bore Sight Laser',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'optical_calibration', 'rotary_tailcap'],
    sceneTags: ['laser', 'optical', 'calibration', 'precision', 'hardware', 'product', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_anodized', options: ['tactical_anodized', 'machined_brass', 'lab_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barrelLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.64, max: 0.96, step: 0.04 },
        hasArborKit: { type: 'boolean', group: 'structure', default: true },
        hasReticleRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Anodized Red Laser Kit',
            values: { colorway: 'tactical_anodized', accentColor: '', barrelLength: 0.78, hasArborKit: true, hasReticleRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Titanium Unit',
            values: { colorway: 'lab_titanium', accentColor: '', barrelLength: 0.64, hasArborKit: false, hasReticleRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Master Brass Calibration Set',
            values: { colorway: 'machined_brass', accentColor: '', barrelLength: 0.96, hasArborKit: true, hasReticleRing: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night 520nm Green Collimator',
            values: { colorway: 'tactical_anodized', accentColor: '#22FF66', barrelLength: 0.82, hasArborKit: true, hasReticleRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bench Brass Sighter',
            values: { colorway: 'machined_brass', accentColor: '#FF2A3B', barrelLength: 0.72, hasArborKit: true, hasReticleRing: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['optical_collimator_target', 'digital_caliper_showcase', 'torque_driver_kit', 'precision_laser_level'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_anodized', 'machined_brass', 'lab_titanium'], 'tactical_anodized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barrelLength = clamp(options.barrelLength, 0.64, 0.96, 0.78);
    const hasArborKit = options.hasArborKit !== undefined ? Boolean(options.hasArborKit) : true;
    const hasReticleRing = options.hasReticleRing !== undefined ? Boolean(options.hasReticleRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, barrelLength, hasArborKit, hasReticleRing, nightMode, scale: S });

    const PALETTES = {
        tactical_anodized: { body: '#363D47', knurl: '#242931', brass: '#D4A24C', steel: '#9AA8B8', plinth: '#232830', glow: '#FF2A3B', label: '635nm RED' },
        machined_brass: { body: '#C89B45', knurl: '#463A2C', brass: '#E2BA64', steel: '#B4C0CC', plinth: '#2A2521', glow: '#FF2A3B', label: '635nm PRO' },
        lab_titanium: { body: '#C6D0DA', knurl: '#485464', brass: '#D4A24C', steel: '#7E8FA2', plinth: '#222A34', glow: '#00E5FF', label: '520nm LAB' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_anodized;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bLen = barrelLength * S;
    const L = strictLayout({
        S,
        bLen,
        halfBLen: bLen * 0.5,
        rBody: 0.088 * S,
        rBezel: 0.104 * S,
        rTail: 0.082 * S,
        plinthW: 0.76 * S,
        plinthH: 0.13 * S,
        plinthD: Math.max(0.86 * S, bLen + 0.24 * S),
        axisY: 0.13 * S + 0.24 * S,
        cradleFrontZ: bLen * 0.20,
        cradleRearZ: -bLen * 0.22,
        frontBezelZ: bLen * 0.5,
        rearTailZ: -bLen * 0.5,
        rReticle: 0.175 * S
    });

    const matBody = makeMat('mat_laser_body', 'primary_surface', {
        color: pal.body, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matKnurl = makeMat('mat_laser_knurl', 'secondary_trim', {
        color: pal.knurl, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_laser_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_laser_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_laser_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matDarkTrim = makeMat('mat_laser_baffle', 'secondary_trim', {
        color: '#181C22', roughness: 0.76, metalness: 0.12
    });
    const matGlass = makeMat('mat_laser_lens', 'glass_clear', {
        color: '#AEE6FF', roughness: 0.08, metalness: 0.10, transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matLaserGlow = makeMat('mat_laser_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_anodized;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_laser_body) matByName.mat_laser_body.color.set(p.body);
        if (matByName.mat_laser_knurl) matByName.mat_laser_knurl.color.set(p.knurl);
        if (matByName.mat_laser_brass) matByName.mat_laser_brass.color.set(p.brass);
        if (matByName.mat_laser_steel) matByName.mat_laser_steel.color.set(p.steel);
        if (matByName.mat_laser_plinth) matByName.mat_laser_plinth.color.set(p.plinth);
        if (matByName.mat_laser_glow) {
            matByName.mat_laser_glow.color.set(g);
            setDayEmissive(matByName.mat_laser_glow, g, 0.45);
            setNightEmissive(matByName.mat_laser_glow, g, 1.85);
        }
    });

    // 1. Calibration Plinth, Rubber Feet & Recessed Deck
    const plinth = markNamedPart(makeMesh(
        'laser_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckPlate = makeMesh(
        'laser_plinth_deck',
        makeRecessedPanel(L.plinthW * 0.88, 0.024 * S, L.plinthD * 0.88, 0.028 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
        matSteel
    );
    deckPlate.position.set(0, L.plinthH + 0.006 * S, 0);
    animGroup.add(deckPlate);

    const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.009 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`laser_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkTrim);
            foot.position.set(sx * (L.plinthW * 0.41), 0.012 * S, sz * (L.plinthD * 0.41));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Front Spec Plaque Bezel + 512px Calibration Decal
    const plaqueBezel = markNamedPart(makeMesh(
        'laser_spec_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.084 * S, 0.036 * S, 0.010 * S, 2, 2.6),
        matSteel
    ));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_laser_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('BORE SIGHT LASER', 82, h * 0.45, w - 104);
        ctx2d.fillStyle = '#9FB0C4';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText(`CLASS IIIA · ${pal.label} · <5mW`, 82, h * 0.77, w - 104);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('laser_spec_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 2. Twin Precision V-Cradle Stanchions (Bridge Plinth to Main Barrel)
    const stanchionH = L.axisY - L.plinthH - L.rBody * 0.58;
    const stanchionGeo = makeRoundedBox(0.145 * S, stanchionH + 0.03 * S, 0.062 * S, 0.012 * S, 2, 2.5);
    const padGeo = makeRoundedBox(0.165 * S, 0.036 * S, 0.072 * S, 0.010 * S, 2, 2.5);
    for (const [tag, zPos] of [['front', L.cradleFrontZ], ['rear', L.cradleRearZ]]) {
        const stanchion = markNamedPart(makeMesh(`laser_cradle_stanchion_${tag}`, stanchionGeo, matSteel));
        stanchion.position.set(0, L.plinthH + stanchionH * 0.5, zPos);
        const pad = makeMesh(`laser_cradle_pad_${tag}`, padGeo, matDarkTrim);
        pad.position.set(0, L.axisY - L.rBody * 0.76, zPos);
        animGroup.add(stanchion, pad);
    }
    stanchionGeo.dispose();
    padGeo.dispose();

    // 3. Main Machined Optical Barrel (Watertight Lathe Profile along +Z)
    const latheSeg = lodSeg(28, 16);
    const bodyProfile = [
        [0, -L.halfBLen],
        [L.rTail * 0.92, -L.halfBLen],
        [L.rBody * 0.96, -L.halfBLen + 0.03 * S],
        [L.rBody, -L.halfBLen + 0.05 * S],
        [L.rBody, -L.halfBLen * 0.42],
        [L.rBody * 0.93, -L.halfBLen * 0.38],
        [L.rBody * 0.93, L.halfBLen * 0.22],
        [L.rBody * 1.04, L.halfBLen * 0.26],
        [L.rBody * 1.04, L.halfBLen * 0.62],
        [L.rBezel, L.halfBLen * 0.68],
        [L.rBezel, L.halfBLen - 0.032 * S],
        [L.rBezel * 0.88, L.halfBLen],
        [0, L.halfBLen]
    ];
    const barrelBody = markNamedPart(makeMesh(
        'laser_barrel_body',
        bakeConvexEdgeHighlight(makeLatheProfile(bodyProfile, latheSeg), 0.16),
        matBody
    ));
    barrelBody.rotation.x = Math.PI * 0.5;
    barrelBody.position.set(0, L.axisY, 0);
    animGroup.add(barrelBody);

    // Knurled Central Grip Sleeve
    const knurlProfile = [
        [0, -L.halfBLen * 0.36],
        [L.rBody * 0.97, -L.halfBLen * 0.36],
        [L.rBody * 1.03, -L.halfBLen * 0.32],
        [L.rBody * 1.03, L.halfBLen * 0.16],
        [L.rBody * 0.97, L.halfBLen * 0.20],
        [0, L.halfBLen * 0.20]
    ];
    const knurlSleeve = markNamedPart(makeMesh('laser_knurl_sleeve', makeLatheProfile(knurlProfile, latheSeg), matKnurl));
    knurlSleeve.rotation.x = Math.PI * 0.5;
    knurlSleeve.position.set(0, L.axisY, 0);
    animGroup.add(knurlSleeve);

    // Forward Brass Accent Ring & Front Collimator Crown Bezel
    const brassCollarGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rBody * 1.08, -0.018 * S],
        [L.rBody * 1.10, 0],
        [L.rBody * 1.08, 0.018 * S],
        [0, 0.018 * S]
    ], latheSeg);
    const brassCollar = makeMesh('laser_brass_accent_collar', brassCollarGeo, matBrass);
    brassCollar.rotation.x = Math.PI * 0.5;
    brassCollar.position.set(0, L.axisY, L.halfBLen * 0.64);
    animGroup.add(brassCollar);

    const bezelRingGeo = new THREE.TorusGeometry(L.rBezel * 0.84, 0.018 * S, 10, latheSeg);
    const frontBezel = markNamedPart(makeMesh('laser_front_bezel_crown', bezelRingGeo, matBrass));
    frontBezel.position.set(0, L.axisY, L.frontBezelZ - 0.004 * S);
    animGroup.add(frontBezel);
    bezelRingGeo.dispose();

    // Recessed Dark Optical Baffle + Laser Emitter Core Pivot + Glass Collimator Lens
    const baffleGeo = makeLatheProfile([
        [0, -0.020 * S],
        [L.rBezel * 0.72, -0.020 * S],
        [L.rBezel * 0.72, 0.010 * S],
        [0, 0.010 * S]
    ], lodSeg(20, 12));
    const opticalBaffle = makeMesh('laser_optical_baffle', baffleGeo, matDarkTrim);
    opticalBaffle.rotation.x = Math.PI * 0.5;
    opticalBaffle.position.set(0, L.axisY, L.frontBezelZ - 0.002 * S);
    animGroup.add(opticalBaffle);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axisY, L.frontBezelZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const diodeGeo = new THREE.SphereGeometry(0.026 * S, 12, 10);
    const diodeMesh = makeMesh('laser_diode_emitter', diodeGeo, matLaserGlow, false);
    diodeMesh.scale.set(1, 1, 0.55);
    corePivot.add(diodeMesh);
    diodeGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rBezel * 0.66, 16, 12);
    const lensMesh = markNamedPart(makeMesh('laser_collimator_lens', lensGeo, matGlass, false));
    lensMesh.scale.set(1, 1, 0.24);
    lensMesh.position.set(0, L.axisY, L.frontBezelZ + 0.012 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Top-Down Machined Spec Boss & Decal (Top-Down View Polish)
    const topBoss = makeMesh('laser_top_spec_boss', makeRoundedBox(0.088 * S, 0.024 * S, 0.16 * S, 0.006 * S, 2, 2.6), matBody);
    topBoss.position.set(0, L.axisY + L.rBody * 0.94, -L.halfBLen * 0.08);
    animGroup.add(topBoss);

    const matTopDecal = makeCanvasDecal('mat_laser_top_label', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141921';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('ZERO ALIGN', 24, h * 0.40, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('0.05 MOA', 24, h * 0.76, w - 48);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('laser_top_label_face', topBoss, matTopDecal, [0.068 * S, 0.132 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 4. Micro-Adjustment Windage (+X) & Elevation (+Y) Turrets + Opposite Lock Bosses
    const turretZ = L.halfBLen * 0.44;
    const turretHousingGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.036 * S, 0.032 * S],
        [0.028 * S, 0.040 * S],
        [0, 0.040 * S]
    ], lodSeg(16, 10));
    const turretCapGeo = makeLatheProfile([
        [0, 0],
        [0.026 * S, 0],
        [0.026 * S, 0.018 * S],
        [0.018 * S, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(14, 8));

    const elevHousing = markNamedPart(makeMesh('laser_turret_elevation', turretHousingGeo, matKnurl));
    elevHousing.position.set(0, L.axisY + L.rBody * 0.88, turretZ);
    const elevCap = makeMesh('laser_turret_elevation_cap', turretCapGeo, matBrass);
    elevCap.position.set(0, L.axisY + L.rBody * 0.88 + 0.034 * S, turretZ);

    const windHousing = markNamedPart(makeMesh('laser_turret_windage', turretHousingGeo, matKnurl));
    windHousing.rotation.z = -Math.PI * 0.5;
    windHousing.position.set(L.rBody * 0.88, L.axisY, turretZ);
    const windCap = makeMesh('laser_turret_windage_cap', turretCapGeo, matBrass);
    windCap.rotation.z = -Math.PI * 0.5;
    windCap.position.set(L.rBody * 0.88 + 0.034 * S, L.axisY, turretZ);

    const lockBossGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.026 * S, 8);
    const lockBossL = makeMesh('laser_turret_lock_l', lockBossGeo, matSteel);
    lockBossL.rotation.z = Math.PI * 0.5;
    lockBossL.position.set(-L.rBody * 0.96, L.axisY, turretZ);
    const lockBossBot = makeMesh('laser_turret_lock_bot', lockBossGeo, matSteel);
    lockBossBot.position.set(0, L.axisY - L.rBody * 0.96, turretZ);
    animGroup.add(elevHousing, elevCap, windHousing, windCap, lockBossL, lockBossBot);
    lockBossGeo.dispose();

    // 5. Rotary Knurled Battery Tail-Cap Pivot (-Z End) & Status LED Ring
    const tailCapPivot = markNamedPart(mountPivotAtLocal('tail_cap_pivot', animGroup, [0, L.axisY, L.rearTailZ], {
        role: 'rotary_switch', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const tailProfile = [
        [0, -0.095 * S],
        [L.rTail * 0.72, -0.095 * S],
        [L.rTail * 0.96, -0.075 * S],
        [L.rTail * 0.96, -0.015 * S],
        [L.rTail * 0.88, 0.015 * S],
        [0, 0.015 * S]
    ];
    const tailBody = makeMesh('laser_tail_cap_body', makeLatheProfile(tailProfile, latheSeg), matKnurl);
    tailBody.rotation.x = Math.PI * 0.5;
    const tailBtn = makeMesh('laser_tail_power_btn', makeLatheProfile([
        [0, -0.112 * S],
        [0.038 * S, -0.112 * S],
        [0.044 * S, -0.090 * S],
        [0, -0.090 * S]
    ], lodSeg(16, 10)), matBrass);
    tailBtn.rotation.x = Math.PI * 0.5;
    const statusRingGeo = new THREE.TorusGeometry(L.rTail * 0.88, 0.008 * S, 8, latheSeg);
    const statusRing = makeMesh('laser_tail_status_ring', statusRingGeo, matLaserGlow, false);
    statusRing.position.set(0, 0, -0.014 * S);
    tailCapPivot.add(tailBody, tailBtn, statusRing);
    statusRingGeo.dispose();

    // 6. Rear Docked Hex Calibration Key (Back 3/4 Polish)
    const hexKeyPts = [
        [-0.14 * S, L.plinthH + 0.026 * S, -L.plinthD * 0.36],
        [0.10 * S, L.plinthH + 0.026 * S, -L.plinthD * 0.36],
        [0.14 * S, L.plinthH + 0.026 * S, -L.plinthD * 0.30]
    ];
    const hexKeyMesh = markNamedPart(makeMesh(
        'laser_calibration_hex_key',
        makeTaperedTube(hexKeyPts, 0.011 * S, 14, 6, { capEnds: true }),
        matSteel
    ));
    const clipGeo = makeRoundedBox(0.024 * S, 0.028 * S, 0.030 * S, 0.005 * S, 2, 2.4);
    const clipL = makeMesh('laser_key_clip_l', clipGeo, matDarkTrim);
    clipL.position.set(-0.08 * S, L.plinthH + 0.016 * S, -L.plinthD * 0.36);
    const clipR = makeMesh('laser_key_clip_r', clipGeo, matDarkTrim);
    clipR.position.set(0.05 * S, L.plinthH + 0.016 * S, -L.plinthD * 0.36);
    animGroup.add(hexKeyMesh, clipL, clipR);
    clipGeo.dispose();

    // 7. Structure Knob A: Interchangeable Solid Brass Caliber Arbor Kit
    if (hasArborKit) {
        const arborSpecs = [
            { tag: 'cal22', x: -L.plinthW * 0.30, z: -0.14 * S, rArbor: 0.026 * S, h: 0.13 * S },
            { tag: 'cal30', x: -L.plinthW * 0.30, z: 0.04 * S, rArbor: 0.034 * S, h: 0.15 * S },
            { tag: 'cal50', x: -L.plinthW * 0.30, z: 0.24 * S, rArbor: 0.044 * S, h: 0.17 * S }
        ];
        const grommetGeo = new THREE.TorusGeometry(0.048 * S, 0.009 * S, 8, 16);
        for (const a of arborSpecs) {
            const arborGeo = makeLatheProfile([
                [0, -0.015 * S],
                [a.rArbor * 1.15, -0.015 * S],
                [a.rArbor * 1.15, 0.025 * S],
                [a.rArbor, 0.035 * S],
                [a.rArbor, a.h * 0.72],
                [a.rArbor * 0.68, a.h],
                [0, a.h]
            ], lodSeg(18, 12));
            const arborMesh = markNamedPart(makeMesh(`laser_arbor_${a.tag}`, bakeConvexEdgeHighlight(arborGeo, 0.14), matBrass));
            arborMesh.position.set(a.x, L.plinthH + 0.008 * S, a.z);
            const grommet = makeMesh(`laser_arbor_socket_${a.tag}`, grommetGeo, matDarkTrim);
            grommet.rotation.x = Math.PI * 0.5;
            grommet.position.set(a.x, L.plinthH + 0.014 * S, a.z);
            animGroup.add(arborMesh, grommet);
        }
        grommetGeo.dispose();
    }

    // 8. Structure Knob B: Floating Optical Alignment Reticle Ring (ring_1_pivot)
    if (hasReticleRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.axisY, L.frontBezelZ + 0.065 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const reticleGeo = new THREE.TorusGeometry(L.rReticle, 0.009 * S, 8, lodSeg(28, 18));
        const reticleMesh = makeMesh('laser_reticle_ring', reticleGeo, matBrass, false);
        reticleMesh.userData.allowFloat = true;
        ringPivot.add(reticleMesh);
        reticleGeo.dispose();

        const tickGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.010 * S, 0.003 * S, 2, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const tick = makeMesh(`laser_reticle_tick_${i + 1}`, tickGeo, matLaserGlow, false);
            tick.position.set(Math.cos(ang) * (L.rReticle - 0.022 * S), Math.sin(ang) * (L.rReticle - 0.022 * S), 0);
            tick.rotation.z = ang + Math.PI * 0.5;
            tick.userData.allowFloat = true;
            ringPivot.add(tick);
        }
        tickGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('label_anchor', animGroup, [0, L.axisY + L.rBody + 0.20 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', animGroup, [0, L.axisY, L.frontBezelZ + 0.022 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_bore_sight_laser_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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