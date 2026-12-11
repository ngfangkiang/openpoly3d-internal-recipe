// Asset: giant_analog_wristwatch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial horology showcase wristwatch with articulated hands, rotating bezel, exhibition caseback, and optional plinth.

export const meta = {
    id: 'giant_analog_wristwatch',
    name: 'Giant Analog Wristwatch',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'timepiece_display'],
    sceneTags: ['watch', 'wristwatch', 'analog', 'clock', 'horology', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_brass', options: ['heritage_brass', 'midnight_steel', 'alpine_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseThickness: { type: 'number', group: 'proportion', default: 0.18, min: 0.14, max: 0.24, step: 0.02 },
        hasChronoPushers: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Brass Chrono', values: { colorway: 'heritage_brass', accentColor: '', caseThickness: 0.18, hasChronoPushers: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Field Dress', values: { colorway: 'midnight_steel', accentColor: '', caseThickness: 0.14, hasChronoPushers: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Diver Edition', values: { colorway: 'heritage_brass', accentColor: '', caseThickness: 0.24, hasChronoPushers: true, hasPedestal: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Luminous Night Dial', values: { colorway: 'midnight_steel', accentColor: '#00E5FF', caseThickness: 0.20, hasChronoPushers: true, hasPedestal: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Alpine Dress Plinth', values: { colorway: 'alpine_emerald', accentColor: '#FF9E2C', caseThickness: 0.16, hasChronoPushers: false, hasPedestal: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['luxury_watch_winder_box', 'mechanical_desk_chronometer', 'leather_valet_display_tray', 'jeweler_loupe_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_brass', 'midnight_steel', 'alpine_emerald'], 'heritage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseThickness = clamp(options.caseThickness, 0.14, 0.24, 0.18);
    const hasChronoPushers = options.hasChronoPushers !== undefined ? Boolean(options.hasChronoPushers) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseThickness, hasChronoPushers, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        heritage_brass: {
            caseHex: '#D4A24C', bezelHex: '#3A414A', strapHex: '#5A3A22',
            plinthHex: '#6E4726', dialHex: '#1D2430', secondHex: '#C93B4B', lumeHex: '#FF9E2C'
        },
        midnight_steel: {
            caseHex: '#B8C4D0', bezelHex: '#252B36', strapHex: '#2B313B',
            plinthHex: '#2E333B', dialHex: '#162238', secondHex: '#2F6FD6', lumeHex: '#00E5FF'
        },
        alpine_emerald: {
            caseHex: '#C9B37E', bezelHex: '#234D38', strapHex: '#4E3422',
            plinthHex: '#5C3D24', dialHex: '#1A3B2C', secondHex: '#E07A2F', lumeHex: '#7CFF9B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_brass;
    const lumeHex = resolveHex(accentColor, pal.lumeHex);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH: 0.14 * S,
        plinthD: 0.64 * S,
        standH: hasPedestal ? 0.28 * S : 0.0,
        rCase: 0.34 * S,
        rDial: 0.275 * S,
        rBezelOuter: 0.348 * S,
        rBezelInner: 0.282 * S,
        caseD: caseThickness * S,
        caseHalfD: caseThickness * 0.5 * S,
        dialZ: (caseThickness * 0.5 - 0.052) * S,
        strapW: 0.28 * S,
        strapThick: 0.044 * S,
        rStrapLoopZ: 0.28 * S,
        watchY: (hasPedestal ? 0.56 : 0.42) * S,
        watchZ: 0.12 * S,
        rCrown: 0.056 * S,
        rPusher: 0.032 * S,
        hasChronoPushers,
        hasPedestal
    });

    const matCase = makeMat('mat_watch_case', 'metal_hardware', {
        color: pal.caseHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matBezel = makeMat('mat_watch_bezel', 'secondary_trim', {
        color: pal.bezelHex, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.85
    });
    const matStrap = makeMat('mat_watch_strap', 'primary_surface', {
        color: pal.strapHex, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'wood_natural', {
        color: pal.plinthHex, roughness: 0.82, metalness: 0.03, microKind: 'wood'
    });
    const matDialBg = makeMat('mat_watch_dial_bg', 'secondary_trim', {
        color: pal.dialHex, roughness: 0.42, metalness: 0.18
    });
    const matSecond = makeMat('mat_watch_second', 'cloth_accent', {
        color: pal.secondHex, roughness: 0.28, metalness: 0.20
    });
    const matRuby = makeMat('mat_watch_ruby', 'glass_clear', {
        color: '#D9264E', roughness: 0.12, metalness: 0.25
    });
    const matGlass = makeMat('mat_watch_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matLume = makeMat('mat_watch_lume', 'emissive_core', {
        color: lumeHex, roughness: 0.14, metalness: 0.06,
        emissive: lumeHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.24,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.08, cx, cy, rMax);
        grad.addColorStop(0, '#2B3648');
        grad.addColorStop(1, '#121822');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * 0.91, 0, Math.PI * 2);
        ctx2d.stroke();

        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = rMax * (isMajor ? 0.80 : 0.85);
            const r1 = rMax * 0.90;
            ctx2d.strokeStyle = isMajor ? '#FFF6E5' : '#9AA6B6';
            ctx2d.lineWidth = isMajor ? 5 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHRONO', cx, cy - rMax * 0.36, w * 0.44);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.fillText('AUTOMATIC 200M', cx, cy - rMax * 0.24, w * 0.46);

        for (const sx of [-1, 1]) {
            const scx = cx + sx * rMax * 0.36;
            ctx2d.strokeStyle = '#8FA0B4';
            ctx2d.lineWidth = 3;
            ctx2d.beginPath();
            ctx2d.arc(scx, cy + rMax * 0.04, rMax * 0.19, 0, Math.PI * 2);
            ctx2d.stroke();
            for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                ctx2d.beginPath();
                ctx2d.moveTo(scx + Math.cos(a) * rMax * 0.14, cy + rMax * 0.04 + Math.sin(a) * rMax * 0.14);
                ctx2d.lineTo(scx + Math.cos(a) * rMax * 0.18, cy + rMax * 0.04 + Math.sin(a) * rMax * 0.18);
                ctx2d.stroke();
            }
        }

        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(cx - 28, cy + rMax * 0.34, 56, 36);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(cx - 28, cy + rMax * 0.34, 56, 36);
        ctx2d.fillStyle = '#181E28';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('08', cx, cy + rMax * 0.34 + 19, 44);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    const matPlaqueDecal = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#171C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CALIBER NO. 08', w * 0.5, h * 0.38, w - 56);
        ctx2d.fillStyle = lumeHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('SWISS AUTOMATIC CHRONOGRAPH', w * 0.5, h * 0.72, w - 56);
    }, {
        width: 512, height: 160,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_brass;
        const g = rHex(applied.accentColor, p.lumeHex);
        if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.caseHex);
        if (matByName.mat_watch_bezel) matByName.mat_watch_bezel.color.set(p.bezelHex);
        if (matByName.mat_watch_strap) matByName.mat_watch_strap.color.set(p.strapHex);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinthHex);
        if (matByName.mat_watch_dial_bg) matByName.mat_watch_dial_bg.color.set(p.dialHex);
        if (matByName.mat_watch_second) matByName.mat_watch_second.color.set(p.secondHex);
        if (matByName.mat_watch_lume) {
            matByName.mat_watch_lume.color.set(g);
            setDayEmissive(matByName.mat_watch_lume, g, 0.24);
            setNightEmissive(matByName.mat_watch_lume, g, 1.55);
        }
        if (matByName.mat_watch_plaque_decal) {
            setDayEmissive(matByName.mat_watch_plaque_decal, g, 0.18);
            setNightEmissive(matByName.mat_watch_plaque_decal, g, 1.25);
        }
    });

    // 1. Optional Display Plinth & Watch Cradle
    if (L.hasPedestal) {
        const plinth = markNamedPart(makeMesh('watch_display_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.022 * S, -0.08 * S);
        animGroup.add(plinth);

        const trimCollar = makeMesh('watch_plinth_collar', makeRoundedBox(L.plinthW * 0.90, 0.024 * S, L.plinthD * 0.88, 0.010 * S, 2, 2.5), matCase);
        trimCollar.position.set(0, L.plinthH + 0.026 * S, -0.08 * S);
        animGroup.add(trimCollar);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`watch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCase);
                foot.position.set(sx * L.plinthW * 0.40, 0.014 * S, -0.08 * S + sz * L.plinthD * 0.38);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const standPillar = markNamedPart(makeMesh('watch_stand_pillar', makeRoundedBox(0.14 * S, 0.17 * S, 0.14 * S, 0.024 * S, 2, 2.5), matCase));
        standPillar.position.set(0, L.plinthH + 0.095 * S, -0.09 * S);
        const standCradle = makeMesh('watch_stand_cradle', makeRoundedBox(L.strapW * 1.12, 0.065 * S, 0.24 * S, 0.022 * S, 2, 2.5), matBezel);
        standCradle.position.set(0, L.plinthH + 0.175 * S, -0.09 * S);
        animGroup.add(standPillar, standCradle);

        const plaqueHousing = markNamedPart(makeMesh('watch_plaque_bezel', makeRoundedBox(0.36 * S, 0.096 * S, 0.038 * S, 0.010 * S, 2, 2.5), matCase));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('watch_plaque_face', plaqueHousing, matPlaqueDecal, [0.30 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 2. Sculpted Watch Case Body + Exhibition Caseback (Back 3/4 Detail)
    const caseProfile = [
        [0, -L.caseHalfD],
        [L.rCase * 0.80, -L.caseHalfD],
        [L.rCase * 0.93, -L.caseHalfD + 0.018 * S],
        [L.rCase, -L.caseHalfD * 0.35],
        [L.rCase * 1.02, 0],
        [L.rCase, L.caseHalfD * 0.45],
        [L.rCase * 0.94, L.caseHalfD - 0.014 * S],
        [L.rBezelInner * 0.98, L.caseHalfD - 0.014 * S],
        [L.rBezelInner * 0.96, L.dialZ - 0.008 * S],
        [0, L.dialZ - 0.008 * S]
    ];
    const caseGeo = makeLatheProfile(caseProfile, 32);
    const caseBody = markNamedPart(makeMesh('watch_case_body', caseGeo, matCase));
    caseBody.rotation.x = Math.PI * 0.5;
    caseBody.position.set(0, L.watchY, L.watchZ);
    animGroup.add(caseBody);

    const casebackRingGeo = makeLatheProfile([
        [L.rCase * 0.58, -0.012 * S],
        [L.rCase * 0.84, -0.012 * S],
        [L.rCase * 0.86, 0.006 * S],
        [L.rCase * 0.58, 0.006 * S]
    ], 28);
    const casebackRing = markNamedPart(makeMesh('watch_caseback_ring', casebackRingGeo, matBezel));
    casebackRing.rotation.x = Math.PI * 0.5;
    casebackRing.position.set(0, L.watchY, L.watchZ - L.caseHalfD - 0.002 * S);
    animGroup.add(casebackRing);

    const notchGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const notch = makeMesh(`watch_caseback_notch_${i}`, notchGeo, matCase);
        notch.position.set(Math.cos(ang) * L.rCase * 0.72, L.watchY + Math.sin(ang) * L.rCase * 0.72, L.watchZ - L.caseHalfD - 0.012 * S);
        notch.rotation.z = ang;
        animGroup.add(notch);
    }
    notchGeo.dispose();

    const movementPlate = makeMesh('watch_movement_plate', makeLatheProfile([[0, -0.006 * S], [L.rCase * 0.59, -0.006 * S], [L.rCase * 0.59, 0.006 * S], [0, 0.006 * S]], 24), matBezel);
    movementPlate.rotation.x = Math.PI * 0.5;
    movementPlate.position.set(0, L.watchY, L.watchZ - L.caseHalfD + 0.004 * S);
    animGroup.add(movementPlate);

    const rotorPts = [
        [-0.02 * S, 0], [0.02 * S, 0], [0.15 * S, -0.05 * S], [0.17 * S, -0.11 * S],
        [0.09 * S, -0.17 * S], [-0.09 * S, -0.17 * S], [-0.17 * S, -0.11 * S], [-0.15 * S, -0.05 * S]
    ];
    const rotorMesh = markNamedPart(makeMesh('watch_movement_rotor', makeBeveledExtrude(rotorPts, 0.010 * S, 0.003 * S, { bevelSegments: 2 }), matCase));
    rotorMesh.position.set(0, L.watchY, L.watchZ - L.caseHalfD - 0.004 * S);
    rotorMesh.rotation.z = 0.42;
    animGroup.add(rotorMesh);

    const jewelGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const [idx, pt] of [[0, 0], [-0.08 * S, 0.08 * S], [0.09 * S, 0.06 * S]].entries()) {
        const jewel = makeMesh(`watch_movement_jewel_${idx}`, jewelGeo, matRuby, false);
        jewel.position.set(pt[0], L.watchY + pt[1], L.watchZ - L.caseHalfD - 0.007 * S);
        animGroup.add(jewel);
    }
    jewelGeo.dispose();

    const rearGlass = makeMesh('watch_caseback_glass', makeLatheProfile([[0, -0.004 * S], [L.rCase * 0.59, -0.004 * S], [L.rCase * 0.59, 0.004 * S], [0, 0.004 * S]], 24), matGlass, false);
    rearGlass.rotation.x = Math.PI * 0.5;
    rearGlass.position.set(0, L.watchY, L.watchZ - L.caseHalfD - 0.012 * S);
    animGroup.add(rearGlass);

    // 3. Sculpted Lugs, Spring Bars & Arched Leather Strap Loop + Buckle
    const lugX = L.strapW * 0.5 + 0.028 * S;
    const lugGeo = makeRoundedBox(0.058 * S, 0.145 * S, L.caseD * 0.72, 0.016 * S, 2, 2.5);
    for (const sy of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`watch_lug_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'l' : 'r'}`, lugGeo, matCase);
            lug.position.set(sx * lugX, L.watchY + sy * (L.rCase + 0.028 * S), L.watchZ - 0.018 * S);
            lug.rotation.set(sy * 0.24, 0, -sx * sy * 0.10);
            animGroup.add(lug);
        }
        const barY = L.watchY + sy * (L.rCase + 0.055 * S);
        const barZ = L.watchZ - 0.026 * S;
        makeStrutBetween(`watch_spring_bar_${sy > 0 ? 't' : 'b'}`, [-lugX, barY, barZ], [lugX, barY, barZ], 0.014 * S, matCase, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
    }
    lugGeo.dispose();

    const strapPts = [];
    const strapSamples = 20;
    const strapCenterZ = L.watchZ - L.rStrapLoopZ;
    for (let i = 0; i <= strapSamples; i++) {
        const t = i / strapSamples;
        const ang = (0.5 - t) * Math.PI * 1.18;
        const yPos = L.watchY + Math.sin(ang) * (L.rCase + 0.052 * S);
        const zPos = strapCenterZ - Math.cos(ang) * L.rStrapLoopZ;
        strapPts.push([0, yPos, zPos]);
    }
    strapPts.unshift([0, L.watchY + L.rCase + 0.052 * S, L.watchZ - 0.024 * S]);
    strapPts.push([0, L.watchY - L.rCase - 0.052 * S, L.watchZ - 0.024 * S]);

    const strapGeo = makeTaperedTube(strapPts, L.strapThick * 0.5, 28, 8, {
        profile: 'strap', aspect: L.strapW / L.strapThick, widthHint: [1, 0, 0]
    });
    const strapMesh = markNamedPart(makeMesh('watch_leather_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);

    const buckleZ = strapCenterZ - L.rStrapLoopZ - 0.008 * S;
    const buckleFrame = markNamedPart(makeMesh('watch_strap_buckle', makeRoundedBox(L.strapW + 0.044 * S, 0.105 * S, L.strapThick + 0.026 * S, 0.012 * S, 2, 2.5), matCase));
    buckleFrame.position.set(0, L.watchY - 0.02 * S, buckleZ);
    const buckleTang = makeMesh('watch_buckle_tang', makeRoundedBox(0.028 * S, 0.115 * S, 0.018 * S, 0.006 * S, 2, 2.4), matCase);
    buckleTang.position.set(0, L.watchY - 0.02 * S, buckleZ - (L.strapThick * 0.5 + 0.014 * S));
    animGroup.add(buckleFrame, buckleTang);

    const keeperGeo = makeRoundedBox(L.strapW + 0.030 * S, 0.042 * S, L.strapThick + 0.020 * S, 0.010 * S, 2, 2.5);
    for (const [idx, ky] of [0.11 * S, -0.15 * S].entries()) {
        const keeper = makeMesh(`watch_strap_keeper_${idx}`, keeperGeo, matStrap);
        keeper.position.set(0, L.watchY + ky, strapCenterZ - L.rStrapLoopZ + Math.abs(ky) * 0.18);
        animGroup.add(keeper);
    }
    keeperGeo.dispose();

    // 4. Rotating Bezel Pivot + 12 Pips + Crown Pivot + Optional Chrono Pushers
    const bezelPivot = markNamedPart(mountPivotAtLocal('bezel_pivot', animGroup, [0, L.watchY, L.watchZ + L.caseHalfD - 0.004 * S], {
        role: 'bezel_ring', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const bezelGeo = makeLatheProfile([
        [L.rBezelInner, -0.014 * S],
        [L.rBezelOuter, -0.014 * S],
        [L.rBezelOuter * 0.99, 0.012 * S],
        [L.rBezelInner * 1.03, 0.018 * S],
        [L.rBezelInner, 0.012 * S]
    ], 32);
    const bezelMesh = makeMesh('watch_bezel_ring', bezelGeo, matBezel);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelPivot.add(bezelMesh);

    const pipGeo = makeRoundedBox(0.016 * S, 0.032 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const rPip = (L.rBezelInner + L.rBezelOuter) * 0.5;
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        if (i === 0) {
            const triPts = [[0, -0.022 * S], [0.022 * S, 0.018 * S], [-0.022 * S, 0.018 * S]];
            const triPip = makeMesh('watch_bezel_lume_tri', makeBeveledExtrude(triPts, 0.010 * S, 0.002 * S, { bevelSegments: 2 }), matLume, false);
            triPip.position.set(0, rPip, 0.016 * S);
            bezelPivot.add(triPip);
        } else {
            const pip = makeMesh(`watch_bezel_pip_${i}`, pipGeo, matCase);
            pip.position.set(Math.sin(ang) * rPip, Math.cos(ang) * rPip, 0.016 * S);
            pip.rotation.z = -ang;
            bezelPivot.add(pip);
        }
    }
    pipGeo.dispose();

    const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.rCase + 0.038 * S, L.watchY, L.watchZ], {
        role: 'winding_crown', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const crownTube = makeMesh('watch_crown_tube', makeLatheProfile([[0, -0.036 * S], [L.rCrown * 0.52, -0.036 * S], [L.rCrown * 0.52, 0.0], [0, 0.0]], 16), matCase);
    crownTube.rotation.z = -Math.PI * 0.5;
    const crownGear = makeMesh('watch_crown_knurl', bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rCrown, L.rCrown * 0.87, 0.52), 0.044 * S, 0.006 * S, { axis: 'x', bevelSegments: 2 })), matCase);
    crownGear.position.set(0.016 * S, 0, 0);
    const crownCap = makeMesh('watch_crown_cap', makeLatheProfile([[0, 0], [L.rCrown * 0.72, 0], [L.rCrown * 0.58, 0.014 * S], [0, 0.016 * S]], 16), matBezel);
    crownCap.rotation.z = -Math.PI * 0.5;
    crownCap.position.set(0.036 * S, 0, 0);
    crownPivot.add(crownTube, crownGear, crownCap);

    if (L.hasChronoPushers) {
        const guardGeo = makeRoundedBox(0.046 * S, 0.032 * S, 0.054 * S, 0.008 * S, 2, 2.4);
        for (const sy of [-1, 1]) {
            const guard = makeMesh(`watch_crown_guard_${sy > 0 ? 't' : 'b'}`, guardGeo, matCase);
            guard.position.set(L.rCase + 0.008 * S, L.watchY + sy * 0.068 * S, L.watchZ);
            animGroup.add(guard);

            const pAng = sy * (Math.PI / 6);
            const px = Math.cos(pAng) * (L.rCase + 0.022 * S);
            const py = L.watchY + Math.sin(pAng) * (L.rCase + 0.022 * S);
            const pusherStem = makeMesh(`watch_pusher_stem_${sy > 0 ? 't' : 'b'}`, makeLatheProfile([[0, -0.024 * S], [L.rPusher * 0.68, -0.024 * S], [L.rPusher * 0.68, 0.024 * S], [0, 0.024 * S]], 14), matBezel);
            pusherStem.position.set(px, py, L.watchZ);
            pusherStem.rotation.z = pAng - Math.PI * 0.5;
            const pusherCap = makeMesh(`watch_pusher_cap_${sy > 0 ? 't' : 'b'}`, makeLatheProfile([[0, 0], [L.rPusher, 0], [L.rPusher * 0.94, 0.024 * S], [0, 0.026 * S]], 16), matCase);
            pusherCap.position.set(Math.cos(pAng) * (L.rCase + 0.042 * S), L.watchY + Math.sin(pAng) * (L.rCase + 0.042 * S), L.watchZ);
            pusherCap.rotation.z = pAng - Math.PI * 0.5;
            animGroup.add(pusherStem, pusherCap);
        }
        guardGeo.dispose();
    }

    // 5. Recessed Dial Plate, Circular Decal, 3D Applied Indices & Articulated Hands
    const dialPlate = markNamedPart(makeMesh('watch_dial_plate', makeLatheProfile([[0, -0.008 * S], [L.rDial, -0.008 * S], [L.rDial, 0.008 * S], [0, 0.008 * S]], 32), matDialBg));
    dialPlate.rotation.x = Math.PI * 0.5;
    dialPlate.position.set(0, L.watchY, L.watchZ + L.dialZ);
    animGroup.add(dialPlate);

    mountSurfaceDecal('watch_dial_graphics', dialPlate, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const markerZ = L.watchZ + L.dialZ + 0.018 * S;
    const rMarker = L.rDial * 0.76;
    const majorIdxGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.010 * S, 0.003 * S, 2, 2.4);
    const minorIdxGeo = makeRoundedBox(0.014 * S, 0.040 * S, 0.009 * S, 0.002 * S, 2, 2.4);
    const lumeBarGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.006 * S, 0.002 * S, 2, 2.4);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const isCardinal = i % 3 === 0;
        const idxMesh = makeMesh(`watch_hour_index_${i}`, isCardinal ? majorIdxGeo : minorIdxGeo, matCase);
        idxMesh.position.set(Math.sin(ang) * rMarker, L.watchY + Math.cos(ang) * rMarker, markerZ);
        idxMesh.rotation.z = -ang;
        animGroup.add(idxMesh);
        if (isCardinal) {
            const lumeBar = makeMesh(`watch_hour_lume_${i}`, lumeBarGeo, matLume, false);
            lumeBar.position.set(Math.sin(ang) * rMarker, L.watchY + Math.cos(ang) * rMarker, markerZ + 0.004 * S);
            lumeBar.rotation.z = -ang;
            animGroup.add(lumeBar);
        }
    }
    majorIdxGeo.dispose();
    minorIdxGeo.dispose();
    lumeBarGeo.dispose();

    const hourPivot = markNamedPart(mountPivotAtLocal('hour_hand_pivot', animGroup, [0, L.watchY, L.watchZ + L.dialZ + 0.026 * S], {
        role: 'hour_hand', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0.0014, spinAxis: 'z' }
    }));
    const hourOffset = makeOffsetGroup(hourPivot, 'hour_hand_offset', { rot: [0, 0, 1.02] });
    const hourPts = [[-0.016 * S, -0.025 * S], [0.016 * S, -0.025 * S], [0.013 * S, 0.125 * S], [0, 0.158 * S], [-0.013 * S, 0.125 * S]];
    hourOffset.add(makeMesh('watch_hour_hand', makeBeveledExtrude(hourPts, 0.006 * S, 0.0015 * S, { bevelSegments: 2 }), matCase));
    const hourLume = makeMesh('watch_hour_hand_lume', makeRoundedBox(0.008 * S, 0.088 * S, 0.004 * S, 0.001 * S, 2, 2.4), matLume, false);
    hourLume.position.set(0, 0.068 * S, 0.004 * S);
    hourOffset.add(hourLume);

    const minutePivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', animGroup, [0, L.watchY, L.watchZ + L.dialZ + 0.036 * S], {
        role: 'minute_hand', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0.0167, spinAxis: 'z' }
    }));
    const minuteOffset = makeOffsetGroup(minutePivot, 'minute_hand_offset', { rot: [0, 0, -1.05] });
    const minPts = [[-0.013 * S, -0.030 * S], [0.013 * S, -0.030 * S], [0.010 * S, 0.190 * S], [0, 0.228 * S], [-0.010 * S, 0.190 * S]];
    minuteOffset.add(makeMesh('watch_minute_hand', makeBeveledExtrude(minPts, 0.005 * S, 0.0015 * S, { bevelSegments: 2 }), matCase));
    const minLume = makeMesh('watch_minute_hand_lume', makeRoundedBox(0.007 * S, 0.135 * S, 0.004 * S, 0.001 * S, 2, 2.4), matLume, false);
    minLume.position.set(0, 0.105 * S, 0.0035 * S);
    minuteOffset.add(minLume);

    const secondPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', animGroup, [0, L.watchY, L.watchZ + L.dialZ + 0.045 * S], {
        role: 'second_hand', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 1.0, spinAxis: 'z' }
    }));
    const secondOffset = makeOffsetGroup(secondPivot, 'second_hand_offset', { rot: [0, 0, 2.62] });
    const secShaft = makeMesh('watch_second_hand', makeRoundedBox(0.006 * S, 0.295 * S, 0.004 * S, 0.001 * S, 2, 2.4), matSecond);
    secShaft.position.set(0, 0.088 * S, 0);
    const secCounter = makeMesh('watch_second_counterweight', makeLatheProfile([[0, -0.003 * S], [0.018 * S, -0.003 * S], [0.018 * S, 0.003 * S], [0, 0.003 * S]], 14), matSecond);
    secCounter.rotation.x = Math.PI * 0.5;
    secCounter.position.set(0, -0.056 * S, 0);
    secondOffset.add(secShaft, secCounter);

    const pinionCap = makeMesh('watch_center_pinion', makeLatheProfile([[0, -0.004 * S], [0.022 * S, -0.004 * S], [0.020 * S, 0.008 * S], [0, 0.012 * S]], 16), matCase);
    pinionCap.rotation.x = Math.PI * 0.5;
    pinionCap.position.set(0, L.watchY, L.watchZ + L.dialZ + 0.050 * S);
    animGroup.add(pinionCap);

    // 6. Domed Sapphire Crystal
    const crystalPts = [];
    const rCrys = L.rBezelInner * 1.01;
    for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const r = u * rCrys;
        const domeY = Math.cos(u * Math.PI * 0.5) * 0.022 * S;
        crystalPts.push([r, domeY]);
    }
    crystalPts.push([rCrys, -0.004 * S]);
    crystalPts.push([0, -0.004 * S]);
    const crystalMesh = markNamedPart(makeMesh('watch_sapphire_crystal', makeLatheProfile(crystalPts, 32), matGlass, false));
    crystalMesh.rotation.x = Math.PI * 0.5;
    crystalMesh.position.set(0, L.watchY, L.watchZ + L.caseHalfD + 0.006 * S);
    animGroup.add(crystalMesh);

    addSocket('label_anchor', animGroup, [0, L.watchY + L.rCase + 0.16 * S, L.watchZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_watch_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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