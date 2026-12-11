// Asset: ui_key_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'ui_key_icon',
    name: '3D Key Icon Showcase',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'key', 'security', 'access', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_gold', options: ['saas_gold', 'cyber_cobalt', 'emerald_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.24, step: 0.04 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasKeyTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Access Key',
            values: { colorway: 'saas_gold', accentColor: '', extrudeDepth: 0.16, hasOrbitRing: true, hasKeyTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Vault Key',
            values: { colorway: 'emerald_vault', accentColor: '', extrudeDepth: 0.12, hasOrbitRing: false, hasKeyTag: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Sovereign Key',
            values: { colorway: 'saas_gold', accentColor: '', extrudeDepth: 0.24, hasOrbitRing: true, hasKeyTag: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Cyber Security Key',
            values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.16, hasOrbitRing: true, hasKeyTag: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Fobbed Cobalt Key',
            values: { colorway: 'cyber_cobalt', accentColor: '#FF9E2C', extrudeDepth: 0.20, hasOrbitRing: false, hasKeyTag: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ui_padlock_icon', 'ui_shield_badge_icon', 'ui_vault_safe_icon', 'ui_fingerprint_token'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_gold', 'cyber_cobalt', 'emerald_vault'], 'saas_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.12, 0.24, 0.16);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasKeyTag = options.hasKeyTag !== undefined ? Boolean(options.hasKeyTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasKeyTag, nightMode, scale: S });

    const PALETTES = {
        saas_gold: { primary: '#D4A24C', metal: '#B8C4D0', frame: '#F2E8DC', plinth: '#252A34', glow: '#FF9E2C' },
        cyber_cobalt: { primary: '#2F6FD6', metal: '#B8C4D0', frame: '#DCE4EC', plinth: '#202632', glow: '#00E5FF' },
        emerald_vault: { primary: '#3B8C5A', metal: '#D4A24C', frame: '#E8F6F2', plinth: '#232D2B', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        stemH: 0.16 * S,
        cradleY: 0.30 * S,
        cradleH: 0.09 * S,
        shaftW: 0.13 * S,
        shaftH: 0.50 * S,
        shaftBotY: 0.315 * S,
        shaftCenterY: 0.565 * S,
        shaftTopY: 0.815 * S,
        collarH: 0.085 * S,
        rBowOuter: 0.25 * S,
        rBowInner: 0.125 * S,
        bowCenterY: 1.0825 * S,
        keyD: extrudeDepth * S,
        keyCenterY: 0.815 * S,
        rOrbit: 0.52 * S,
        rTagRing: 0.048 * S,
        hasOrbitRing,
        hasKeyTag
    });

    const matKeyPrimary = makeMat('mat_key_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.45
    });
    const matKeyMetal = makeMat('mat_key_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
    });
    const matKeyFrame = makeMat('mat_key_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.08
    });
    const matPlinth = makeMat('mat_key_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_key_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_key_primary) matByName.mat_key_primary.color.set(p.primary);
        if (matByName.mat_key_metal) matByName.mat_key_metal.color.set(p.metal);
        if (matByName.mat_key_frame) matByName.mat_key_frame.color.set(p.frame);
        if (matByName.mat_key_plinth) matByName.mat_key_plinth.color.set(p.plinth);
        if (matByName.mat_key_glow) {
            matByName.mat_key_glow.color.set(g);
            setDayEmissive(matByName.mat_key_glow, g, 0.35);
            setNightEmissive(matByName.mat_key_glow, g, 1.50);
        }
    });

    // Plinth & front telemetry plaque
    const plinth = markNamedPart(makeMesh(
        'showcase_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthDeck = makeMesh(
        'showcase_plinth_deck',
        makeRoundedBox(L.plinthW - 0.06 * S, 0.024 * S, L.plinthD - 0.06 * S, 0.010 * S, 2, roleProfile.smoothness),
        matKeyMetal
    );
    plinthDeck.position.set(0, L.plinthH + 0.004 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matKeyMetal);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'showcase_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6),
        matKeyMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_key_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 22, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#11161F';
        ctx2d.beginPath();
        ctx2d.arc(62, h * 0.5, 9, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ACCESS KEY', 106, h * 0.46, w - 130);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = '600 22px monospace';
        ctx2d.fillText('AES-256 · VERIFIED', 106, h * 0.78, w - 130);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const plinthRearPlate = makeMesh(
        'showcase_plinth_rear_plate',
        makeRecessedPanel(0.32 * S, 0.08 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S),
        matKeyMetal
    );
    plinthRearPlate.rotation.y = Math.PI;
    plinthRearPlate.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(plinthRearPlate);

    // Pedestal stem & keyhole cradle
    const stem = makeMesh(
        'showcase_stem',
        makeRoundedBox(0.14 * S, L.stemH, 0.14 * S, 0.024 * S, 2, 2.5),
        matKeyMetal
    );
    stem.position.set(0, L.plinthH + L.stemH * 0.5 - 0.01 * S, 0);
    animGroup.add(stem);

    const stemCollar = makeMesh(
        'showcase_stem_collar',
        makeRoundedBox(0.22 * S, 0.034 * S, 0.22 * S, 0.012 * S, 2, roleProfile.smoothness),
        matKeyFrame
    );
    stemCollar.position.set(0, L.plinthH + 0.022 * S, 0);
    animGroup.add(stemCollar);

    const cradle = markNamedPart(makeMesh(
        'showcase_cradle',
        makeRoundedBox(0.22 * S, L.cradleH, L.keyD + 0.07 * S, 0.022 * S, 3, 2.5),
        matKeyFrame
    ));
    cradle.position.set(0, L.cradleY, 0);
    animGroup.add(cradle);

    // Key shaft, front/rear fuller recesses & tip cap
    const keyShaft = markNamedPart(makeMesh(
        'key_shaft',
        makeRoundedBox(L.shaftW, L.shaftH, L.keyD, 0.026 * S, 3, 2.55),
        matKeyPrimary
    ));
    keyShaft.position.set(0, L.shaftCenterY, 0);
    animGroup.add(keyShaft);

    const fullerGeo = makeRecessedPanel(L.shaftW * 0.54, L.shaftH * 0.72, 0.034 * S, 0.014 * S, 0.018 * S, 0.005 * S);
    const fullerFront = makeMesh('key_shaft_fuller_f', fullerGeo, matKeyMetal);
    fullerFront.position.set(0, L.shaftCenterY, L.keyD * 0.5 - 0.008 * S);
    const fullerRear = makeMesh('key_shaft_fuller_b', fullerGeo, matKeyMetal);
    fullerRear.rotation.y = Math.PI;
    fullerRear.position.set(0, L.shaftCenterY, -L.keyD * 0.5 + 0.008 * S);
    animGroup.add(fullerFront, fullerRear);
    fullerGeo.dispose();

    const tipCap = makeMesh(
        'key_tip_cap',
        makeRoundedBox(L.shaftW + 0.028 * S, 0.056 * S, L.keyD + 0.028 * S, 0.016 * S, 2, 2.5),
        matKeyMetal
    );
    tipCap.position.set(0, L.shaftBotY + 0.032 * S, 0);
    animGroup.add(tipCap);

    // Stepped lathe collar bridging shaft and bow
    const collarGeo = makeLatheProfile([
        [0, -L.collarH * 0.5],
        [0.088 * S, -L.collarH * 0.5],
        [0.105 * S, -L.collarH * 0.24],
        [0.092 * S, 0],
        [0.114 * S, L.collarH * 0.28],
        [0.098 * S, L.collarH * 0.5],
        [0, L.collarH * 0.5]
    ], 20, [1.0, 1.0, Math.max(0.72, (L.keyD + 0.03 * S) / (0.21 * S))], 32);
    const keyCollar = markNamedPart(makeMesh('key_collar', collarGeo, matKeyMetal));
    keyCollar.position.set(0, L.shaftTopY + 0.016 * S, 0);
    animGroup.add(keyCollar);

    const collarRing = makeMesh(
        'key_collar_ring',
        new THREE.TorusGeometry(0.106 * S, 0.014 * S, 8, 20),
        matKeyFrame
    );
    collarRing.rotation.x = Math.PI * 0.5;
    collarRing.scale.set(1.0, Math.max(0.72, (L.keyD + 0.03 * S) / (0.21 * S)), 1.0);
    collarRing.position.set(0, L.shaftTopY + 0.016 * S, 0);
    animGroup.add(collarRing);

    // Key bow (sculpted beveled ring with inner aperture)
    const bowSegs = 24;
    const outerBowPts = [];
    const innerHolePts = [];
    for (let i = 0; i < bowSegs; i++) {
        const a = (i / bowSegs) * Math.PI * 2;
        const c = Math.cos(a);
        const s = Math.sin(a);
        // Subtle superellipse squircle contour for modern UI icon silhouette
        const sq = 1.0 + 0.045 * Math.cos(4 * a);
        outerBowPts.push([c * L.rBowOuter * sq, s * L.rBowOuter * sq]);
    }
    for (let i = bowSegs - 1; i >= 0; i--) {
        const a = (i / bowSegs) * Math.PI * 2;
        innerHolePts.push([Math.cos(a) * L.rBowInner, Math.sin(a) * L.rBowInner]);
    }
    const bowGeo = makeBeveledExtrude(outerBowPts, L.keyD, 0.020 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, holes: [innerHolePts]
    });
    const keyBow = markNamedPart(makeMesh('key_bow', bowGeo, matKeyPrimary));
    keyBow.position.set(0, L.bowCenterY, 0);
    animGroup.add(keyBow);

    // Front & rear aperture bezel rings + 8 cardinal rivets for 4-view detail
    const bezelGeo = new THREE.TorusGeometry(L.rBowInner + 0.016 * S, 0.015 * S, 10, 24);
    const bezelFront = makeMesh('key_bow_bezel_f', bezelGeo, matKeyMetal);
    bezelFront.position.set(0, L.bowCenterY, L.keyD * 0.5 + 0.008 * S);
    const bezelRear = makeMesh('key_bow_bezel_b', bezelGeo, matKeyMetal);
    bezelRear.position.set(0, L.bowCenterY, -L.keyD * 0.5 - 0.008 * S);
    animGroup.add(bezelFront, bezelRear);
    bezelGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const studAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const rStud = (L.rBowOuter + L.rBowInner) * 0.5;
    for (const [idx, ang] of studAngles.entries()) {
        for (const sz of [-1, 1]) {
            const stud = makeMesh(`key_bow_stud_${idx}_${sz > 0 ? 'f' : 'b'}`, studGeo, matKeyFrame);
            stud.position.set(
                Math.cos(ang) * rStud,
                L.bowCenterY + Math.sin(ang) * rStud,
                sz * (L.keyD * 0.5 + 0.012 * S)
            );
            animGroup.add(stud);
        }
    }
    studGeo.dispose();

    // Crown finial & status LED on top of bow
    const bowCrown = makeMesh(
        'key_bow_crown',
        makeRoundedBox(0.14 * S, 0.062 * S, L.keyD * 0.86, 0.016 * S, 2, 2.5),
        matKeyMetal
    );
    bowCrown.position.set(0, L.bowCenterY + L.rBowOuter + 0.014 * S, 0);
    animGroup.add(bowCrown);

    const bowLed = makeMesh(
        'key_bow_led',
        makeRoundedBox(0.084 * S, 0.020 * S, L.keyD * 0.92, 0.006 * S, 2, 2.4),
        matGlow,
        false
    );
    bowLed.position.set(0, L.bowCenterY + L.rBowOuter + 0.022 * S, 0);
    animGroup.add(bowLed);

    // Floating holographic security core inside bow aperture
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bowCenterY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh(
        'showcase_core_gem',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.072 * S, 0))),
        matGlow,
        false
    );
    coreGem.userData.allowFloat = true;
    corePivot.add(coreGem);

    // Sculpted stepped bitting teeth (+X side)
    const teethSpecs = [
        { name: 'key_tooth_1', w: 0.21 * S, h: 0.068 * S, y: L.shaftBotY + 0.105 * S },
        { name: 'key_tooth_2', w: 0.14 * S, h: 0.060 * S, y: L.shaftBotY + 0.215 * S },
        { name: 'key_tooth_3', w: 0.185 * S, h: 0.064 * S, y: L.shaftBotY + 0.325 * S }
    ];
    for (const t of teethSpecs) {
        const tooth = markNamedPart(makeMesh(
            t.name,
            makeRoundedBox(t.w, t.h, L.keyD * 0.72, 0.016 * S, 3, 2.55),
            matKeyPrimary
        ));
        tooth.position.set(L.shaftW * 0.5 + t.w * 0.5 - 0.024 * S, t.y, 0);
        animGroup.add(tooth);
    }

    const toothRail = makeMesh(
        'key_tooth_rail',
        makeRoundedBox(0.042 * S, 0.28 * S, L.keyD * 0.78, 0.010 * S, 2, 2.5),
        matKeyMetal
    );
    toothRail.position.set(L.shaftW * 0.5 + 0.018 * S, L.shaftBotY + 0.215 * S, 0);
    animGroup.add(toothRail);

    const toothLed = makeMesh(
        'key_tooth_code_led',
        makeRoundedBox(0.072 * S, 0.018 * S, L.keyD * 0.76, 0.005 * S, 2, 2.4),
        matGlow,
        false
    );
    toothLed.position.set(L.shaftW * 0.5 + 0.088 * S, L.shaftBotY + 0.215 * S, 0);
    animGroup.add(toothLed);

    // Optional attached security key-fob tag (-X side)
    if (hasKeyTag) {
        const tagRing = makeMesh(
            'key_tag_ring',
            new THREE.TorusGeometry(L.rTagRing, 0.011 * S, 8, 20),
            matKeyMetal
        );
        tagRing.position.set(-L.rBowOuter - 0.016 * S, L.bowCenterY - 0.045 * S, 0);
        animGroup.add(tagRing);

        const tagLink = makeMesh(
            'key_tag_link',
            makeRoundedBox(0.026 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.4),
            matKeyMetal
        );
        tagLink.position.set(-L.rBowOuter - 0.032 * S, L.bowCenterY - 0.112 * S, 0);
        tagLink.rotation.z = 0.14;
        animGroup.add(tagLink);

        const tagGroup = makeGroup('key_tag_group');
        tagGroup.position.set(-L.rBowOuter - 0.056 * S, L.bowCenterY - 0.235 * S, 0);
        tagGroup.rotation.z = 0.12;
        animGroup.add(tagGroup);

        const tagBody = markNamedPart(makeMesh(
            'key_tag_body',
            makeRoundedBox(0.165 * S, 0.22 * S, 0.056 * S, 0.022 * S, 3, 2.6),
            matKeyFrame
        ));
        tagGroup.add(tagBody);

        const matTagDecal = makeCanvasDecal('mat_key_tag_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181E29';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(42, 48, w - 84, 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 44px sans-serif';
            ctx2d.fillText('ID-01', 42, h * 0.62, w - 84);
            ctx2d.fillStyle = '#9BA7B8';
            ctx2d.font = '600 24px monospace';
            ctx2d.fillText('PASSKEY', 42, h * 0.82, w - 84);
        }, {
            width: 256, height: 320,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
        });
        mountSurfaceDecal('key_tag_face', tagBody, matTagDecal, [0.122 * S, 0.168 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: tagGroup
        });

        const tagRearRecess = makeMesh(
            'key_tag_rear_recess',
            makeRecessedPanel(0.11 * S, 0.14 * S, 0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S),
            matPlinth
        );
        tagRearRecess.rotation.y = Math.PI;
        tagRearRecess.position.set(0, 0, -0.026 * S);
        tagGroup.add(tagRearRecess);
    }

    // Optional orbiting ring with dual data nodes
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.keyCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.019 * S, 8, 28);
        const orbitRing = makeMesh('showcase_orbit_ring', ringGeo, matKeyMetal);
        orbitRing.rotation.set(0.48, 0, 0.28);
        orbitRing.userData.allowFloat = true;
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        for (const [idx, sx] of [-1, 1].entries()) {
            const node = makeMesh(`showcase_orbit_node_${idx + 1}`, nodeGeo, matGlow, false);
            node.position.set(sx * L.rOrbit * Math.cos(0.28), sx * L.rOrbit * Math.sin(0.28), 0);
            node.userData.allowFloat = true;
            ringPivot.add(node);
        }
        nodeGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.bowCenterY + L.rBowOuter + 0.15 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_key_showcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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