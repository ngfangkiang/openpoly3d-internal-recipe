// Asset: ui_3d_lock_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Style: vinyl_chibi / apple_minimal_saas

export const meta = {
    id: 'ui_3d_lock_icon',
    name: '3D Security Padlock Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'security_badge', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'lock', 'padlock', 'security', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'vault_gold', 'cyber_emerald', 'obsidian_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.02 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Cobalt Security',
            values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.24, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Standalone Lock',
            values: { colorway: 'cyber_emerald', accentColor: '', extrudeDepth: 0.18, hasPedestal: false, hasOrbitRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Vault Gold',
            values: { colorway: 'vault_gold', accentColor: '', extrudeDepth: 0.32, hasPedestal: true, hasOrbitRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Encrypted Pulse',
            values: { colorway: 'obsidian_rose', accentColor: '#00E5FF', extrudeDepth: 0.26, hasPedestal: true, hasOrbitRing: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimal Gold Pedestal',
            values: { colorway: 'vault_gold', accentColor: '#FF9E2C', extrudeDepth: 0.28, hasPedestal: true, hasOrbitRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ui_3d_shield_badge', 'ui_3d_key_token', 'ui_3d_cloud_vault', 'ui_3d_fingerprint_scanner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'vault_gold', 'cyber_emerald', 'obsidian_rose'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.16, 0.34, 0.24);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasPedestal, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { body: '#2F6FD6', metal: '#DCE4EC', trim: '#252A34', glass: '#8FD3F4', glow: '#00E5FF', label: 'AES-256 LOCKED' },
        vault_gold: { body: '#D4A24C', metal: '#F2E8DC', trim: '#2B2420', glass: '#FBE6B2', glow: '#FF9E2C', label: 'VAULT SECURED' },
        cyber_emerald: { body: '#3B8C5A', metal: '#D6E8DF', trim: '#1F2A28', glass: '#9CE8C6', glow: '#3FB950', label: 'ZERO-TRUST OK' },
        obsidian_rose: { body: '#3A414A', metal: '#E0C6CE', trim: '#1D2028', glass: '#F4A9BE', glow: '#FF3B6B', label: 'ENCRYPTED v2' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = hasPedestal ? 0.15 * S : 0;
    const stemH = hasPedestal ? 0.16 * S : 0.028 * S;
    const bodyW = 0.66 * S;
    const bodyH = 0.56 * S;
    const bodyD = extrudeDepth * S;
    const bodyY = plinthH + stemH + bodyH * 0.5;
    const bodyTopY = bodyY + bodyH * 0.5;
    const shackleSpanHalf = 0.185 * S;
    const shackleArchH = 0.34 * S;

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        bodyW,
        bodyH,
        bodyD,
        bodyY,
        bodyTopY,
        shackleSpanHalf,
        shackleArchH,
        rShackle: 0.056 * S,
        rOrbit: Math.max(bodyW, bodyH) * 0.74,
        topAnchorY: bodyTopY + shackleArchH + 0.16 * S
    });

    const matBody = makeMat('mat_lock_body', 'primary_surface', {
        color: pal.body, roughness: 0.32, metalness: 0.10, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.16
    });
    const matMetal = makeMat('mat_lock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_lock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_lock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, transparentLayer: 'outer'
    });
    const matGlow = makeMat('mat_lock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lock_body) matByName.mat_lock_body.color.set(p.body);
        if (matByName.mat_lock_metal) matByName.mat_lock_metal.color.set(p.metal);
        if (matByName.mat_lock_trim) matByName.mat_lock_trim.color.set(p.trim);
        if (matByName.mat_lock_glass) matByName.mat_lock_glass.color.set(p.glass);
        if (matByName.mat_lock_glow) {
            matByName.mat_lock_glow.color.set(g);
            setDayEmissive(matByName.mat_lock_glow, g, 0.35);
            setNightEmissive(matByName.mat_lock_glow, g, 1.50);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'lock_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
            matTrim
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`lock_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'lock_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.095 * S, 0.044 * S, 0.012 * S, 2, 2.6),
            matMetal
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_lock_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(46, h * 0.5, 14, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.label, 80, h * 0.5, w - 104);
        }, {
            width: 512, height: 144, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('lock_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.070 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const stem = makeMesh('lock_pedestal_stem', makeRoundedBox(0.15 * S, L.stemH + 0.04 * S, 0.15 * S, 0.026 * S, 2, 2.5), matMetal);
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        const collarGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.22 * S, 0.014 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('lock_stem_collar_bot', collarGeo, matBody);
        collarBot.position.set(0, L.plinthH + 0.016 * S, 0);
        const collarTop = makeMesh('lock_stem_collar_top', collarGeo, matBody);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.012 * S, 0);
        animGroup.add(stem, collarBot, collarTop);
        collarGeo.dispose();
    } else {
        const padGeo = makeRoundedBox(0.11 * S, 0.034 * S, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pad = makeMesh(`lock_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matTrim);
                pad.position.set(sx * (L.bodyW * 0.34), 0.017 * S, sz * (L.bodyD * 0.28));
                animGroup.add(pad);
            }
        }
        padGeo.dispose();
    }

    const lockBody = markNamedPart(makeMesh(
        'lock_body_main',
        makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.095 * S, 3, 2.6),
        matBody
    ));
    lockBody.position.set(0, L.bodyY, 0);
    animGroup.add(lockBody);

    const waistBand = makeMesh(
        'lock_waist_bumper',
        makeRoundedBox(L.bodyW + 0.024 * S, 0.088 * S, L.bodyD + 0.016 * S, 0.028 * S, 2, 2.5),
        matTrim
    );
    waistBand.position.set(0, L.bodyY - L.bodyH * 0.20, 0);
    animGroup.add(waistBand);

    for (const sx of [-1, 1]) {
        const sideRib = makeMesh(
            `lock_side_grip_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.034 * S, L.bodyH * 0.42, L.bodyD * 0.54, 0.012 * S, 2, 2.5),
            matMetal
        );
        sideRib.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.bodyY + 0.04 * S, 0);
        animGroup.add(sideRib);
    }

    const frontBay = markNamedPart(makeMesh(
        'lock_front_recess_bay',
        makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.64, 0.052 * S, 0.040 * S, 0.026 * S, 0.008 * S, { face: '+z' }),
        matTrim
    ));
    frontBay.position.set(0, L.bodyY + 0.01 * S, L.bodyD * 0.5 + 0.010 * S);
    animGroup.add(frontBay);

    const rEscutcheon = 0.125 * S;
    const escutcheonGeo = makeLatheProfile([
        [0, 0],
        [rEscutcheon, 0],
        [rEscutcheon, 0.016 * S],
        [rEscutcheon * 0.88, 0.028 * S],
        [rEscutcheon * 0.72, 0.028 * S],
        [rEscutcheon * 0.66, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(24, 14));
    const escutcheon = markNamedPart(makeMesh('lock_keyhole_escutcheon', escutcheonGeo, matMetal));
    escutcheon.rotation.x = Math.PI * 0.5;
    escutcheon.position.set(0, L.bodyY + 0.01 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(escutcheon);

    const keyholePts = [
        [-0.036 * S, -0.072 * S],
        [0.036 * S, -0.072 * S],
        [0.022 * S, 0.004 * S],
        [0.046 * S, 0.026 * S],
        [0.046 * S, 0.064 * S],
        [0.020 * S, 0.084 * S],
        [-0.020 * S, 0.084 * S],
        [-0.046 * S, 0.064 * S],
        [-0.046 * S, 0.026 * S],
        [-0.022 * S, 0.004 * S]
    ];
    const keyholeSlot = makeMesh(
        'lock_keyhole_slot',
        makeBeveledExtrude(keyholePts, 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }),
        matTrim
    );
    keyholeSlot.position.set(0, L.bodyY + 0.005 * S, L.bodyD * 0.5 + 0.024 * S);
    animGroup.add(keyholeSlot);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bodyY + 0.038 * S, L.bodyD * 0.5 + 0.036 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGem = makeMesh('lock_keyhole_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
    coreGem.scale.set(0.95, 1.05, 0.55);
    const coreRing = makeMesh('lock_keyhole_core_ring', new THREE.TorusGeometry(0.056 * S, 0.007 * S, 8, 20), matGlow, false);
    corePivot.add(coreGem, coreRing);

    const frontGlass = makeMesh(
        'lock_front_shield_lens',
        makeRoundedBox(L.bodyW * 0.56, L.bodyH * 0.50, 0.014 * S, 0.020 * S, 2, 2.5),
        matGlass, false
    );
    frontGlass.position.set(0, L.bodyY + 0.01 * S, L.bodyD * 0.5 + 0.048 * S);
    animGroup.add(frontGlass);

    const rBolt = 0.022 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018 * S, 6);
    const ledGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const fBolt = makeMesh(`lock_front_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            fBolt.rotation.x = Math.PI * 0.5;
            fBolt.position.set(sx * (L.bodyW * 0.40), L.bodyY + sy * (L.bodyH * 0.39), L.bodyD * 0.5 + 0.005 * S);
            animGroup.add(fBolt);

            const rBoltMesh = makeMesh(`lock_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
            rBoltMesh.rotation.x = Math.PI * 0.5;
            rBoltMesh.position.set(sx * (L.bodyW * 0.40), L.bodyY + sy * (L.bodyH * 0.39), -(L.bodyD * 0.5 + 0.005 * S));
            animGroup.add(rBoltMesh);
        }
        const led = makeMesh(`lock_status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matGlow, false);
        led.position.set(sx * (L.bodyW * 0.28), L.bodyY + L.bodyH * 0.40, L.bodyD * 0.5 + 0.006 * S);
        animGroup.add(led);
    }
    boltGeo.dispose();
    ledGeo.dispose();

    const rearBay = makeMesh(
        'lock_rear_vault_bay',
        makeRecessedPanel(L.bodyW * 0.64, L.bodyH * 0.56, 0.048 * S, 0.036 * S, 0.022 * S, 0.008 * S, { face: '-z' }),
        matTrim
    );
    rearBay.position.set(0, L.bodyY, -(L.bodyD * 0.5 + 0.010 * S));
    animGroup.add(rearBay);

    const rearPlate = makeMesh(
        'lock_rear_spec_plate',
        makeRoundedBox(L.bodyW * 0.44, L.bodyH * 0.34, 0.022 * S, 0.012 * S, 2, 2.5),
        matMetal
    );
    rearPlate.position.set(0, L.bodyY, -(L.bodyD * 0.5 + 0.014 * S));
    animGroup.add(rearPlate);

    const matRearDecal = makeCanvasDecal('mat_lock_rear_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#8FA2B8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SEC-CORE 256', w * 0.5, h * 0.36, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.22, h * 0.56, w * 0.56, 12);
        ctx2d.fillStyle = '#9BA8B8';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('SN-09-OPENPOLY', w * 0.5, h * 0.80, w - 40);
    }, { width: 512, height: 256, transparent: false });
    mountSurfaceDecal('lock_rear_spec_decal', rearPlate, matRearDecal, [L.bodyW * 0.38, L.bodyH * 0.27], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const crownRidge = makeMesh(
        'lock_top_crown_bar',
        makeRoundedBox(L.shackleSpanHalf * 1.45, 0.036 * S, L.bodyD * 0.48, 0.014 * S, 2, 2.5),
        matTrim
    );
    crownRidge.position.set(0, L.bodyTopY + 0.008 * S, 0);
    animGroup.add(crownRidge);

    const collarPortGeo = makeLatheProfile([
        [0, -0.025 * S],
        [L.rShackle * 1.48, -0.025 * S],
        [L.rShackle * 1.48, 0.018 * S],
        [L.rShackle * 1.30, 0.036 * S],
        [L.rShackle * 0.96, 0.036 * S],
        [0, 0.036 * S]
    ], lodSeg(18, 12));
    for (const sx of [-1, 1]) {
        const port = makeMesh(`lock_shackle_port_${sx > 0 ? 'l' : 'r'}`, collarPortGeo, matTrim);
        port.position.set(sx * L.shackleSpanHalf, L.bodyTopY, 0);
        animGroup.add(port);
    }
    collarPortGeo.dispose();

    const shacklePivot = markNamedPart(mountPivotAtLocal('shackle_pivot', animGroup, [0, L.bodyTopY, 0], {
        role: 'shackle_unlock', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 0.14 * S] }, slideAxis: [0, 1, 0], defaultOpenRatio: 0
    }));

    const shacklePts = [];
    const straightH = 0.14 * S;
    shacklePts.push([-L.shackleSpanHalf, -0.065 * S, 0]);
    shacklePts.push([-L.shackleSpanHalf, straightH * 0.5, 0]);
    const arcSteps = 12;
    for (let i = 0; i <= arcSteps; i++) {
        const ang = Math.PI - (i / arcSteps) * Math.PI;
        shacklePts.push([
            Math.cos(ang) * L.shackleSpanHalf,
            straightH + Math.sin(ang) * (L.shackleArchH - straightH),
            0
        ]);
    }
    shacklePts.push([L.shackleSpanHalf, straightH * 0.5, 0]);
    shacklePts.push([L.shackleSpanHalf, -0.065 * S, 0]);

    const shackleGeo = makeTaperedTube(shacklePts, L.rShackle, lodSeg(28, 16), lodSeg(14, 10), {
        profile: 'round', widthHint: [0, 0, 1], capEnds: true
    });
    const shackleMesh = markNamedPart(makeMesh('lock_u_shackle', shackleGeo, matMetal));
    shacklePivot.add(shackleMesh);

    const shackleNotch = makeMesh(
        'lock_shackle_collar_ring',
        makeRoundedBox(L.rShackle * 2.28, 0.036 * S, L.rShackle * 2.28, 0.010 * S, 2, 2.4),
        matBody
    );
    shackleNotch.position.set(L.shackleSpanHalf, 0.072 * S, 0);
    shacklePivot.add(shackleNotch);

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.bodyY + 0.06 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 10, lodSeg(32, 20));
        const ringMesh = makeMesh('lock_orbit_halo', ringGeo, matMetal);
        ringMesh.rotation.set(0.42, 0, 0.24);
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const nodeGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.034 * S, 0.012 * S, 2, 2.5);
        const pipGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        for (const [idx, sx] of [-1, 1].entries()) {
            const node = makeMesh(`lock_orbit_node_${idx + 1}`, nodeGeo, matBody);
            node.position.set(sx * L.rOrbit * Math.cos(0.24), sx * L.rOrbit * Math.sin(0.24), 0);
            const pip = makeMesh(`lock_orbit_pip_${idx + 1}`, pipGeo, matGlow, false);
            pip.position.set(0, 0, 0.018 * S);
            node.add(pip);
            ringPivot.add(node);
        }
        nodeGeo.dispose();
        pipGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topAnchorY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_lock_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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