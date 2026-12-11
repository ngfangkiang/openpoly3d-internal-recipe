// Asset: air_puffer | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Rocket Air Puffer (Lens & Electronics Dust Blower) with articulated airflow showcase signifiers.
// Pure modular recipe: compiled to standalone model.js + manifest.json via scripts/pack.mjs.

export const meta = {
    id: 'air_puffer',
    name: 'Rocket Air Puffer',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'handheld_tool', 'product_display'],
    sceneTags: ['product', 'camera', 'studio', 'air_puffer', 'dust_blower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'studio_obsidian', options: ['studio_obsidian', 'crimson_rocket', 'arctic_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.26, max: 0.58, step: 0.08 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasStandBase: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Studio Obsidian Pro',
            values: { colorway: 'studio_obsidian', accentColor: '', nozzleLength: 0.42, finCount: 3, hasStandBase: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Mint Blower',
            values: { colorway: 'arctic_mint', accentColor: '', nozzleLength: 0.26, finCount: 3, hasStandBase: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Crimson Rocket',
            values: { colorway: 'crimson_rocket', accentColor: '', nozzleLength: 0.58, finCount: 4, hasStandBase: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Studio Dock',
            values: { colorway: 'studio_obsidian', accentColor: '#00E5FF', nozzleLength: 0.42, finCount: 4, hasStandBase: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Quad-Fin',
            values: { colorway: 'crimson_rocket', accentColor: '#FF9E2C', nozzleLength: 0.50, finCount: 4, hasStandBase: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lens_cleaning_pen', 'sensor_swab_kit', 'camera_dry_cabinet', 'microfiber_cloth_roll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['studio_obsidian', 'crimson_rocket', 'arctic_mint'], 'studio_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleLength = clamp(options.nozzleLength, 0.26, 0.58, 0.42);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasStandBase = options.hasStandBase !== undefined ? Boolean(options.hasStandBase) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleLength, finCount, hasStandBase, nightMode, scale: S });

    const PALETTES = {
        studio_obsidian: {
            bulb: '#2E3440',
            trim: '#1E232B',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            accent: '#E04F3E',
            plinth: '#232832',
            glow: '#00E5FF'
        },
        crimson_rocket: {
            bulb: '#C93B4B',
            trim: '#2A2F38',
            metal: '#C4CDD6',
            brass: '#D4A24C',
            accent: '#FF9E2C',
            plinth: '#2B2428',
            glow: '#FF9E2C'
        },
        arctic_mint: {
            bulb: '#4FA892',
            trim: '#2B3A42',
            metal: '#DCE4EC',
            brass: '#D4A24C',
            accent: '#2F6FD6',
            plinth: '#243038',
            glow: '#38E8B0'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.68 * S,
        plinthH: 0.13 * S,
        plinthD: 0.56 * S,
        bulbBaseY: hasStandBase ? 0.152 * S : 0.032 * S,
        bulbH: 0.58 * S,
        rBulb: 0.22 * S,
        rNeck: 0.068 * S,
        collarH: 0.105 * S,
        rCollar: 0.082 * S,
        nozzleH: nozzleLength * S,
        rNozzleBase: 0.044 * S,
        rNozzleTip: 0.018 * S,
        finDropY: 0.032 * S,
        finSpanX: 0.092 * S,
        finCount,
        hasStandBase
    });

    const bulbTopY = L.bulbBaseY + L.bulbH;
    const collarTopY = bulbTopY + L.collarH - 0.016 * S;
    const nozzleTopY = collarTopY + L.nozzleH - 0.020 * S;

    const matBulb = makeMat('mat_puffer_bulb', 'primary_surface', {
        color: pal.bulb, roughness: 0.78, metalness: 0.02, microKind: 'rubber', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_puffer_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.05, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_puffer_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.44, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matMetal = makeMat('mat_puffer_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matBrass = makeMat('mat_puffer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_puffer_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_puffer_glass', 'glass_clear', {
        color: '#A8E4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_puffer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_puffer_bulb) matByName.mat_puffer_bulb.color.set(p.bulb);
        if (matByName.mat_puffer_trim) matByName.mat_puffer_trim.color.set(p.trim);
        if (matByName.mat_puffer_metal) matByName.mat_puffer_metal.color.set(p.metal);
        if (matByName.mat_puffer_plinth) matByName.mat_puffer_plinth.color.set(p.plinth);
        if (matByName.mat_puffer_accent) matByName.mat_puffer_accent.color.set(aHex);
        if (matByName.mat_puffer_glow) {
            matByName.mat_puffer_glow.color.set(gHex);
            setDayEmissive(matByName.mat_puffer_glow, gHex, 0.30);
            setNightEmissive(matByName.mat_puffer_glow, gHex, 1.45);
        }
    });

    const latheSeg = lodSeg(24, 14);

    // 1. Optional Studio Display Plinth & Spec Plaque
    if (L.hasStandBase) {
        const plinth = markNamedPart(makeMesh(
            'puffer_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const cradleGeo = makeLatheProfile([
            [0, 0],
            [0.245 * S, 0],
            [0.255 * S, 0.012 * S],
            [0.242 * S, 0.022 * S],
            [0.195 * S, 0.022 * S],
            [0.185 * S, 0.008 * S],
            [0, 0.008 * S]
        ], latheSeg);
        const cradleRing = markNamedPart(makeMesh('puffer_plinth_cradle_ring', cradleGeo, matTrim));
        cradleRing.position.set(0, L.plinthH - 0.006 * S, 0);
        animGroup.add(cradleRing);

        const footGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.095 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`puffer_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'puffer_plaque_bezel',
            makeRoundedBox(0.32 * S, 0.086 * S, 0.038 * S, 0.010 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_puffer_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#10151E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AIR PUFFER PRO', 36, h * 0.36, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px monospace';
            ctx2d.fillText('DUST-FREE OPTICS · 1-WAY VALVE', 36, h * 0.72, w - 72);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('puffer_plaque_face', plaqueHousing, matPlaque, [0.275 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const ledBar = makeMesh('puffer_plinth_led_bar', makeRoundedBox(0.24 * S, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4), matGlow, false);
        ledBar.position.set(0, L.plinthH - 0.014 * S, L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(ledBar);

        const rearPort = makeMesh('puffer_plinth_rear_port', makeRecessedPanel(0.26 * S, 0.068 * S, 0.032 * S, 0.018 * S, 0.018 * S, 0.006 * S), matTrim);
        rearPort.rotation.y = Math.PI;
        rearPort.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 + 0.008 * S);
        animGroup.add(rearPort);
    }

    // 2. Primary Silicone Squeeze Bulb (Watertight Lathe)
    const bulbProfile = [
        [0, 0],
        [0.070 * S, 0.002 * S],
        [0.128 * S, 0.036 * S],
        [0.184 * S, 0.102 * S],
        [0.214 * S, 0.192 * S],
        [L.rBulb, 0.278 * S],
        [0.205 * S, 0.368 * S],
        [0.164 * S, 0.452 * S],
        [0.106 * S, 0.524 * S],
        [L.rNeck, 0.566 * S],
        [0.062 * S, L.bulbH],
        [0, L.bulbH]
    ];
    const bulbMesh = markNamedPart(makeMesh('puffer_bulb_body', makeLatheProfile(bulbProfile, latheSeg), matBulb));
    bulbMesh.position.set(0, L.bulbBaseY, 0);
    animGroup.add(bulbMesh);

    // 3. Bottom One-Way Air Intake Valve Assembly
    const intakeHousingGeo = makeLatheProfile([
        [0, -0.022 * S],
        [0.056 * S, -0.022 * S],
        [0.068 * S, -0.012 * S],
        [0.072 * S, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(18, 12));
    const intakeHousing = markNamedPart(makeMesh('puffer_intake_housing', intakeHousingGeo, matTrim));
    intakeHousing.position.set(0, L.bulbBaseY, 0);
    animGroup.add(intakeHousing);

    const intakeRingGeo = makeLatheProfile([
        [0, -0.027 * S],
        [0.044 * S, -0.027 * S],
        [0.048 * S, -0.018 * S],
        [0, -0.018 * S]
    ], lodSeg(16, 10));
    const intakeRing = makeMesh('puffer_intake_valve_ring', intakeRingGeo, matBrass);
    intakeRing.position.set(0, L.bulbBaseY, 0);
    animGroup.add(intakeRing);

    const intakeCoreGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.012 * S, 10);
    const intakeCore = makeMesh('puffer_intake_grille', intakeCoreGeo, matMetal);
    intakeCore.position.set(0, L.bulbBaseY - 0.024 * S, 0);
    animGroup.add(intakeCore);

    // 4. Tactile Equatorial Silicone Grip Rings (3 Chunky Contoured Bands)
    const gripBands = [
        { y: 0.215 * S, r: 0.214 * S },
        { y: 0.278 * S, r: 0.220 * S },
        { y: 0.340 * S, r: 0.211 * S }
    ];
    for (let i = 0; i < gripBands.length; i++) {
        const b = gripBands[i];
        const bandGeo = new THREE.TorusGeometry(b.r - 0.002 * S, 0.011 * S, 8, latheSeg);
        const bandMesh = makeMesh(`puffer_grip_band_${i + 1}`, bandGeo, i === 1 ? matAccent : matTrim);
        bandMesh.rotation.x = Math.PI * 0.5;
        bandMesh.position.set(0, L.bulbBaseY + b.y, 0);
        animGroup.add(bandMesh);
    }

    // 5. Swept Rocket Stabilizer Fins + Anti-Slip Foot Pads + Root Brackets
    const finPts = [
        [0.095 * S, 0.022 * S],
        [0.195 * S, -L.finDropY],
        [L.rBulb + L.finSpanX, -L.finDropY],
        [L.rBulb + L.finSpanX * 0.86, 0.032 * S],
        [L.rBulb + L.finSpanX * 0.36, 0.155 * S],
        [0.145 * S, 0.225 * S]
    ];
    const finGeo = makeBeveledExtrude(finPts, 0.030 * S, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const footPadGeo = makeRoundedBox(0.088 * S, 0.020 * S, 0.038 * S, 0.006 * S, 2, 2.4);
    const finStrutGeo = makeRoundedBox(0.056 * S, 0.145 * S, 0.044 * S, 0.009 * S, 2, 2.4);

    for (let i = 0; i < L.finCount; i++) {
        const angle = L.finCount === 3
            ? (Math.PI * 0.5 + i * (Math.PI * 2 / 3))
            : (Math.PI * 0.25 + i * (Math.PI * 0.5));
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);

        const finMesh = markNamedPart(makeMesh(`puffer_fin_${i + 1}`, finGeo, matTrim));
        finMesh.position.set(0, L.bulbBaseY, 0);
        finMesh.rotation.y = angle;
        animGroup.add(finMesh);

        const padR = L.rBulb + L.finSpanX * 0.42;
        const footPad = makeMesh(`puffer_fin_pad_${i + 1}`, footPadGeo, matAccent);
        footPad.position.set(cosA * padR, L.bulbBaseY - L.finDropY + 0.008 * S, -sinA * padR);
        footPad.rotation.y = angle;
        animGroup.add(footPad);

        const strutR = 0.168 * S;
        const finStrut = makeMesh(`puffer_fin_strut_${i + 1}`, finStrutGeo, matBulb);
        finStrut.position.set(cosA * strutR, L.bulbBaseY + 0.118 * S, -sinA * strutR);
        finStrut.rotation.y = angle;
        animGroup.add(finStrut);
    }
    finGeo.dispose();
    footPadGeo.dispose();
    finStrutGeo.dispose();

    // 6. Upper Shoulder Bezel, Machined Knurled Aluminum Ferrule & Locking Ring
    const shoulderBezelGeo = makeLatheProfile([
        [0, 0],
        [0.098 * S, 0],
        [0.104 * S, 0.014 * S],
        [0.088 * S, 0.032 * S],
        [0, 0.032 * S]
    ], latheSeg);
    const shoulderBezel = makeMesh('puffer_shoulder_bezel', shoulderBezelGeo, matTrim);
    shoulderBezel.position.set(0, bulbTopY - 0.032 * S, 0);
    animGroup.add(shoulderBezel);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rCollar * 0.94, 0],
        [L.rCollar, 0.014 * S],
        [L.rCollar, L.collarH * 0.58],
        [L.rCollar * 0.84, L.collarH * 0.74],
        [L.rCollar * 0.78, L.collarH],
        [0, L.collarH]
    ], latheSeg);
    const nozzleCollar = markNamedPart(makeMesh('puffer_nozzle_collar', collarGeo, matMetal));
    nozzleCollar.position.set(0, bulbTopY - 0.016 * S, 0);
    animGroup.add(nozzleCollar);

    const lockRingGeo = new THREE.TorusGeometry(L.rCollar * 0.88, 0.010 * S, 8, latheSeg);
    const lockRing = makeMesh('puffer_collar_lock_ring', lockRingGeo, matAccent);
    lockRing.rotation.x = Math.PI * 0.5;
    lockRing.position.set(0, bulbTopY + L.collarH * 0.52, 0);
    animGroup.add(lockRing);

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
        const rivet = makeMesh(`puffer_collar_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.cos(ang) * (L.rCollar - 0.002 * S), bulbTopY + L.collarH * 0.24, Math.sin(ang) * (L.rCollar - 0.002 * S));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // 7. Precision Tapered Air Nozzle, Soft Silicone Tip Guard & Recessed Bore
    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [L.rNozzleBase, 0],
        [L.rNozzleBase * 0.96, L.nozzleH * 0.14],
        [L.rNozzleTip * 1.48, L.nozzleH * 0.55],
        [L.rNozzleTip * 1.08, L.nozzleH * 0.90],
        [L.rNozzleTip, L.nozzleH],
        [0, L.nozzleH]
    ], latheSeg);
    const nozzleTube = markNamedPart(makeMesh('puffer_nozzle_tube', nozzleGeo, matTrim));
    nozzleTube.position.set(0, collarTopY - 0.020 * S, 0);
    animGroup.add(nozzleTube);

    const nozzleTipGuardGeo = new THREE.TorusGeometry(L.rNozzleTip * 1.15, 0.009 * S, 8, lodSeg(16, 10));
    const nozzleTipGuard = markNamedPart(makeMesh('puffer_nozzle_tip_guard', nozzleTipGuardGeo, matAccent));
    nozzleTipGuard.rotation.x = Math.PI * 0.5;
    nozzleTipGuard.position.set(0, nozzleTopY - 0.010 * S, 0);
    animGroup.add(nozzleTipGuard);

    const nozzleBoreGeo = new THREE.CylinderGeometry(L.rNozzleTip * 0.58, L.rNozzleTip * 0.58, 0.010 * S, 10);
    const nozzleBore = makeMesh('puffer_nozzle_bore', nozzleBoreGeo, matGlow, false);
    nozzleBore.position.set(0, nozzleTopY - 0.002 * S, 0);
    animGroup.add(nozzleBore);

    // 8. Front Brand Emblem Medallion (+Z), Rear Grip Vent (-Z), & Asymmetric Side Relief Valve (+X)
    const emblemPad = markNamedPart(makeMesh(
        'puffer_front_emblem_pad',
        makeRoundedBox(0.128 * S, 0.128 * S, 0.036 * S, 0.018 * S, 2, 2.5),
        matMetal
    ));
    emblemPad.position.set(0, L.bulbBaseY + 0.278 * S, L.rBulb - 0.010 * S);
    animGroup.add(emblemPad);

    const matEmblem = makeCanvasDecal('mat_puffer_emblem_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('AIR', w * 0.5, h * 0.40, w * 0.65);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('PRO-1', w * 0.5, h * 0.68, w * 0.65);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('puffer_front_emblem_decal', emblemPad, matEmblem, [0.102 * S, 0.102 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVentPlate = markNamedPart(makeMesh(
        'puffer_rear_vent_plate',
        makeRecessedPanel(0.135 * S, 0.145 * S, 0.034 * S, 0.018 * S, 0.016 * S, 0.006 * S),
        matTrim
    ));
    rearVentPlate.rotation.y = Math.PI;
    rearVentPlate.position.set(0, L.bulbBaseY + 0.278 * S, -L.rBulb + 0.010 * S);
    animGroup.add(rearVentPlate);

    const sideValveBoss = markNamedPart(makeMesh(
        'puffer_side_valve_boss',
        makeRoundedBox(0.052 * S, 0.068 * S, 0.068 * S, 0.014 * S, 2, 2.4),
        matMetal
    ));
    sideValveBoss.position.set(0.175 * S, L.bulbBaseY + 0.425 * S, 0.025 * S);
    sideValveBoss.rotation.z = 0.48;
    animGroup.add(sideValveBoss);

    const sideValveCap = makeMesh('puffer_side_valve_cap', new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.022 * S, 12), matBrass);
    sideValveCap.position.set(0.200 * S, L.bulbBaseY + 0.438 * S, 0.025 * S);
    sideValveCap.rotation.z = -Math.PI * 0.5 + 0.48;
    animGroup.add(sideValveCap);

    // 9. Animated Airflow Vortex Signifier Pivots (Zeroed Rest Pose + Pure-Data idleMotion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, nozzleTopY + 0.072 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.9 }
    }));
    const puffCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const puffCoreMesh = makeMesh('puffer_airflow_core', puffCoreGeo, matGlow, false);
    puffCoreMesh.userData.allowFloat = true;
    corePivot.add(puffCoreMesh);

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, nozzleTopY + 0.042 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.1 }
    }));
    const airRingGeo = new THREE.TorusGeometry(0.068 * S, 0.008 * S, 8, lodSeg(20, 12));
    const airRingMesh = makeMesh('puffer_airflow_ring', airRingGeo, matGlass, false);
    airRingMesh.rotation.set(Math.PI * 0.5 - 0.22, 0, 0.18);
    airRingMesh.userData.allowFloat = true;
    ringPivot.add(airRingMesh);

    // 10. Hardware Sockets & Analytical Physics Colliders
    addSocket('label_anchor', animGroup, [0, nozzleTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('muzzle_fx', animGroup, [0, nozzleTopY + 0.008 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([bulbMesh, nozzleTube, nozzleCollar], {
        name: 'col_air_puffer_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop'
    });
    if (L.hasStandBase) {
        addAutoCollider(animGroup, {
            name: 'col_air_puffer_full', type: 'box', parentNode: animGroup, layer: 'prop'
        });
    }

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