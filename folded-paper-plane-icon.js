// Asset: folded_paper_plane_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | RigClass: handheld_showcase | Style: vinyl_chibi (apple_minimal_saas)

export const meta = {
    id: 'folded_paper_plane_icon',
    name: 'Folded Paper Plane Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'send_message_signifier'],
    sceneTags: ['ui', 'icon', 'paper_plane', 'send', 'messaging', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_sky', options: ['saas_sky', 'coral_mail', 'mint_dispatch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasTrailOrbit: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'SaaS Sky Paper Plane',
            values: { colorway: 'saas_sky', accentColor: '', wingSpan: 1.0, hasTrailOrbit: true, hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Floating Minimal Icon',
            values: { colorway: 'mint_dispatch', accentColor: '', wingSpan: 0.85, hasTrailOrbit: false, hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Wide Coral Express',
            values: { colorway: 'coral_mail', accentColor: '', wingSpan: 1.2, hasTrailOrbit: true, hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Dispatch Signal',
            values: { colorway: 'saas_sky', accentColor: '#00E5FF', wingSpan: 1.05, hasTrailOrbit: true, hasPedestal: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Desk Trophy',
            values: { colorway: 'coral_mail', accentColor: '#FF9E2C', wingSpan: 0.95, hasTrailOrbit: false, hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['notification_bell_icon', 'cloud_upload_icon', 'chat_bubble_stack_icon', 'envelope_badge_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_sky', 'coral_mail', 'mint_dispatch'], 'saas_sky');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.85, 1.2, 1.0);
    const hasTrailOrbit = options.hasTrailOrbit !== undefined ? Boolean(options.hasTrailOrbit) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, hasTrailOrbit, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_sky: { paper: '#F2F7FC', fold: '#C6DCF2', metal: '#2F6FD6', plinth: '#232A36', matte: '#364152', glow: '#00E5FF' },
        coral_mail: { paper: '#FFF6F0', fold: '#F4C6B8', metal: '#D4A24C', plinth: '#2B2326', matte: '#4A3A3D', glow: '#FF9E2C' },
        mint_dispatch: { paper: '#F0FAF6', fold: '#BCE6D6', metal: '#3B8C5A', plinth: '#222F30', matte: '#34494A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_sky;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.14 * S,
        plinthD: 0.58 * S,
        planeCenterY: (hasPedestal ? 0.60 : 0.0) * S,
        planeHalfL: 0.44 * S,
        wingHalfW: 0.38 * wingSpan * S,
        wingThick: 0.036 * S,
        keelH: 0.17 * S,
        keelThick: 0.034 * S,
        rOrbit: 0.50 * Math.max(1.0, wingSpan * 0.96) * S,
        rPin: 0.015 * S,
        rPip: 0.026 * S,
        rCrystal: 0.052 * S,
        hasTrailOrbit,
        hasPedestal
    });

    const matPaper = makeMat('mat_paper_body', 'primary_surface', {
        color: pal.paper, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.55, aoMode: 'warm'
    });
    const matFold = makeMat('mat_paper_fold', 'secondary_trim', {
        color: pal.fold, roughness: 0.44, metalness: 0.04, aoMode: 'cool'
    });
    const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matMatte = makeMat('mat_matte_trim', 'secondary_trim', {
        color: pal.matte, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_glass_bubble', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false
    });
    const matGlow = makeMat('mat_glow_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_sky;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_paper_body) matByName.mat_paper_body.color.set(p.paper);
        if (matByName.mat_paper_fold) matByName.mat_paper_fold.color.set(p.fold);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
        if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
        if (matByName.mat_matte_trim) matByName.mat_matte_trim.color.set(p.matte);
        if (matByName.mat_glow_core) {
            matByName.mat_glow_core.color.set(g);
            setDayEmissive(matByName.mat_glow_core, g, 0.35);
            setNightEmissive(matByName.mat_glow_core, g, 1.50);
        }
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.planeCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y', 'z'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85, swayAmpDeg: 4, swayHz: 0.6 }
    }));

    const planePoseOffset = makeOffsetGroup(corePivot, 'plane_pose_offset', {
        rot: [-0.22, 0, -0.09],
        pos: [0, 0, 0]
    });

    const wingPtsL = [
        [0, L.planeHalfL],
        [0.024 * S, L.planeHalfL * 0.95],
        [L.wingHalfW, -L.planeHalfL * 0.92],
        [0, -L.planeHalfL * 0.74]
    ];
    const wingPtsR = [
        [0, L.planeHalfL],
        [0, -L.planeHalfL * 0.74],
        [-L.wingHalfW, -L.planeHalfL * 0.92],
        [-0.024 * S, L.planeHalfL * 0.95]
    ];

    const wingGeoL = makeBeveledExtrude(wingPtsL, L.wingThick, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 3 });
    const wingGeoR = makeBeveledExtrude(wingPtsR, L.wingThick, 0.008 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 3 });

    const wingGroupL = makeGroup('plane_wing_group_l');
    wingGroupL.rotation.z = 0.16;
    const wingMeshL = markNamedPart(makeMesh('plane_wing_l', wingGeoL, matPaper));
    wingMeshL.rotation.x = Math.PI * 0.5;
    wingGroupL.add(wingMeshL);

    const wingGroupR = makeGroup('plane_wing_group_r');
    wingGroupR.rotation.z = -0.16;
    const wingMeshR = markNamedPart(makeMesh('plane_wing_r', wingGeoR, matPaper));
    wingMeshR.rotation.x = Math.PI * 0.5;
    wingGroupR.add(wingMeshR);

    planePoseOffset.add(wingGroupL, wingGroupR);

    const flapPtsL = [
        [0, L.planeHalfL * 0.86],
        [0.016 * S, L.planeHalfL * 0.80],
        [L.wingHalfW * 0.44, -L.planeHalfL * 0.68],
        [0, -L.planeHalfL * 0.62]
    ];
    const flapPtsR = [
        [0, L.planeHalfL * 0.86],
        [0, -L.planeHalfL * 0.62],
        [-L.wingHalfW * 0.44, -L.planeHalfL * 0.68],
        [-0.016 * S, L.planeHalfL * 0.80]
    ];
    const flapGeoL = makeBeveledExtrude(flapPtsL, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 });
    const flapGeoR = makeBeveledExtrude(flapPtsR, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 });

    const flapGroupL = makeGroup('plane_flap_group_l');
    flapGroupL.position.set(0, -0.014 * S, 0);
    flapGroupL.rotation.z = -0.44;
    const flapMeshL = makeMesh('plane_inner_flap_l', flapGeoL, matFold);
    flapMeshL.rotation.x = Math.PI * 0.5;
    flapGroupL.add(flapMeshL);

    const flapGroupR = makeGroup('plane_flap_group_r');
    flapGroupR.position.set(0, -0.014 * S, 0);
    flapGroupR.rotation.z = 0.44;
    const flapMeshR = makeMesh('plane_inner_flap_r', flapGeoR, matFold);
    flapMeshR.rotation.x = Math.PI * 0.5;
    flapGroupR.add(flapMeshR);

    planePoseOffset.add(flapGroupL, flapGroupR);

    const keelPts = [
        [L.planeHalfL * 0.96, 0.010 * S],
        [-L.planeHalfL * 0.72, 0.012 * S],
        [-L.planeHalfL * 0.80, -L.keelH],
        [-L.planeHalfL * 0.14, -L.keelH * 0.64]
    ];
    const keelGeo = makeBeveledExtrude(keelPts, L.keelThick, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 3 });
    const keelMesh = markNamedPart(makeMesh('plane_keel_spine', keelGeo, matFold));
    planePoseOffset.add(keelMesh);

    const noseGeo = makeLatheProfile([
        [0, 0],
        [0.028 * S, 0.006 * S],
        [0.025 * S, 0.036 * S],
        [0.013 * S, 0.072 * S],
        [0, 0.084 * S]
    ], 16);
    const noseMesh = markNamedPart(makeMesh('plane_nose_cap', noseGeo, matMetal));
    noseMesh.rotation.x = Math.PI * 0.5;
    noseMesh.position.set(0, 0, L.planeHalfL - 0.036 * S);
    planePoseOffset.add(noseMesh);

    const spineTube = makeTaperedTube(
        [[0, 0.016 * S, L.planeHalfL * 0.90], [0, 0.020 * S, 0], [0, 0.016 * S, -L.planeHalfL * 0.72]],
        [0.014 * S, 0.022 * S, 0.018 * S],
        12, 8, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true }
    );
    const dorsalSpine = makeMesh('plane_dorsal_spine', spineTube, matMetal);
    planePoseOffset.add(dorsalSpine);

    const wingletGeo = makeRoundedBox(0.026 * S, 0.092 * S, 0.13 * S, 0.008 * S, 2, roleProfile.smoothness);
    const elevonGeo = makeRoundedBox(L.wingHalfW * 0.56, 0.024 * S, 0.038 * S, 0.007 * S, 2, roleProfile.smoothness);
    const pinGeo = new THREE.SphereGeometry(L.rPin, 8, 6);

    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const hostWing = sx > 0 ? wingGroupL : wingGroupR;

        const winglet = makeMesh(`plane_winglet_${tag}`, wingletGeo, matMetal);
        winglet.position.set(sx * (L.wingHalfW - 0.024 * S), 0.036 * S, -L.planeHalfL * 0.80);
        winglet.rotation.z = -sx * 0.24;
        hostWing.add(winglet);

        const elevon = makeMesh(`plane_elevon_${tag}`, elevonGeo, matMetal);
        elevon.position.set(sx * (L.wingHalfW * 0.44), 0.006 * S, -L.planeHalfL * 0.81);
        elevon.rotation.y = sx * 0.20;
        hostWing.add(elevon);

        const pinF = makeMesh(`plane_wing_pin_${tag}_f`, pinGeo, matMetal);
        pinF.position.set(sx * 0.055 * S, L.wingThick * 0.5 + 0.004 * S, L.planeHalfL * 0.16);
        const pinB = makeMesh(`plane_wing_pin_${tag}_b`, pinGeo, matMetal);
        pinB.position.set(sx * 0.085 * S, L.wingThick * 0.5 + 0.004 * S, -L.planeHalfL * 0.44);
        hostWing.add(pinF, pinB);

        const rearLed = makeMesh(`plane_rear_led_${tag}`, makeRoundedBox(0.016 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.4), matGlow, false);
        rearLed.position.set(sx * 0.032 * S, -0.048 * S, -L.planeHalfL * 0.74 - 0.008 * S);
        planePoseOffset.add(rearLed);
        if (idx < 0) break;
    }
    wingletGeo.dispose();
    elevonGeo.dispose();
    pinGeo.dispose();

    const rearVent = markNamedPart(makeMesh(
        'plane_rear_vent',
        makeRecessedPanel(0.11 * S, 0.095 * S, 0.048 * S, 0.016 * S, 0.024 * S, 0.006 * S, { face: '-z' }),
        matMatte
    ));
    rearVent.position.set(0, -0.048 * S, -L.planeHalfL * 0.73);
    planePoseOffset.add(rearVent);

    const tailFinCap = makeMesh('plane_tail_fin_cap', makeRoundedBox(0.048 * S, 0.055 * S, 0.068 * S, 0.012 * S, 2, 2.5), matMatte);
    tailFinCap.position.set(0, -L.keelH * 0.82, -L.planeHalfL * 0.72);
    planePoseOffset.add(tailFinCap);

    const keelPod = markNamedPart(makeMesh('plane_keel_pod', makeRoundedBox(0.088 * S, 0.086 * S, 0.22 * S, 0.020 * S, 3, 2.6), matMatte));
    keelPod.position.set(0, -L.keelH * 0.58, -0.06 * S);
    const keelBumper = makeMesh('plane_keel_bumper', makeRoundedBox(0.064 * S, 0.032 * S, 0.16 * S, 0.010 * S, 2, 2.5), matMetal);
    keelBumper.position.set(0, -L.keelH * 0.58 - 0.038 * S, -0.06 * S);
    const coreCrystal = makeMesh('plane_core_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal, 0))), matGlow, false);
    coreCrystal.position.set(0, -L.keelH * 0.54, 0.052 * S);
    const glassDome = makeMesh('plane_keel_glass', new THREE.SphereGeometry(L.rCrystal * 1.32, 14, 10), matGlass, false);
    glassDome.position.set(0, -L.keelH * 0.54, 0.052 * S);
    planePoseOffset.add(keelPod, keelBumper, coreCrystal, glassDome);

    const badgeFrame = makeMesh('plane_top_badge_frame', makeRoundedBox(0.145 * S, 0.018 * S, 0.115 * S, 0.006 * S, 2, 2.5), matMetal);
    badgeFrame.position.set(L.wingHalfW * 0.44, L.wingThick * 0.5 + 0.004 * S, -L.planeHalfL * 0.26);
    badgeFrame.rotation.y = 0.24;
    wingGroupL.add(badgeFrame);

    const matWingDecal = makeCanvasDecal('mat_wing_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(64, h * 0.68);
        ctx2d.lineTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w - 64, h * 0.68);
        ctx2d.lineTo(w * 0.50, h * 0.54);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SEND', w * 0.5, h * 0.86, w - 64);
    }, {
        width: 512, height: 384, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('plane_top_decal', badgeFrame, matWingDecal, [0.125 * S, 0.095 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: wingGroupL
    });

    if (hasTrailOrbit) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.planeCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringTilted = makeGroup('showcase_orbit_tilted');
        ringTilted.rotation.set(0.46, 0, 0.24);
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 28);
        ringTilted.add(makeMesh('showcase_orbit_ring', ringGeo, matMetal));
        ringGeo.dispose();

        const pipGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3 + 0.4;
            const pip = makeMesh(`orbit_pip_${i}`, pipGeo, matGlow, false);
            pip.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            ringTilted.add(pip);
        }
        pipGeo.dispose();
        ringPivot.add(ringTilted);

        const trailCurve = [
            [0, -0.048 * S, -L.planeHalfL * 0.72],
            [0.02 * S, -0.075 * S, -L.planeHalfL * 0.94],
            [0.06 * S, -0.115 * S, -L.planeHalfL * 1.16],
            [0.09 * S, -0.145 * S, -L.planeHalfL * 1.32]
        ];
        const trailMesh = markNamedPart(makeMesh(
            'plane_trail_ribbon',
            makeTaperedTube(trailCurve, [0.024 * S, 0.020 * S, 0.014 * S, 0.006 * S], 14, 8, { profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0], capEnds: true }),
            matGlow, false
        ));
        planePoseOffset.add(trailMesh);

        const bandGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 16);
        const band1 = makeMesh('trail_band_1', bandGeo, matMetal);
        band1.position.set(0.018 * S, -0.072 * S, -L.planeHalfL * 0.92);
        const band2 = makeMesh('trail_band_2', bandGeo, matMetal);
        band2.position.set(0.055 * S, -0.110 * S, -L.planeHalfL * 1.14);
        planePoseOffset.add(band1, band2);
        bandGeo.dispose();
    }

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthTrim = makeMesh('showcase_plinth_trim', makeRoundedBox(L.plinthW * 0.86, 0.024 * S, L.plinthD * 0.86, 0.012 * S, 2, 2.5), matMetal);
        plinthTrim.position.set(0, L.plinthH + 0.010 * S, 0);
        animGroup.add(plinthTrim);

        const footGeo = makeRoundedBox(0.10 * S, 0.026 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.042 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(36, h * 0.32, 34, 54);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('DISPATCH // 01', 92, h * 0.64, w - 120);
        }, {
            width: 512, height: 160, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const pylonBase = makeMesh('showcase_pylon_base', makeRoundedBox(0.18 * S, 0.036 * S, 0.18 * S, 0.012 * S, 2, 2.5), matMatte);
        pylonBase.position.set(0, L.plinthH + 0.028 * S, -0.04 * S);
        animGroup.add(pylonBase);

        const pylonTopY = L.planeCenterY - L.keelH * 0.52;
        makeStrutBetween('showcase_pylon_strut', [0, L.plinthH + 0.024 * S, -0.04 * S], [0, pylonTopY, -0.04 * S], [0.028 * S, 0.022 * S], matMetal, {
            embed: 0.020 * S, radialSeg: 12, parent: animGroup
        });

        const pylonCradle = makeMesh('showcase_pylon_cradle', makeRoundedBox(0.11 * S, 0.042 * S, 0.12 * S, 0.012 * S, 2, 2.5), matMetal);
        pylonCradle.position.set(0, pylonTopY, -0.04 * S);
        animGroup.add(pylonCradle);
    }

    addSocket('label_anchor', animGroup, [0, L.planeCenterY + 0.34 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_paper_plane_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}