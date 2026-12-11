// Asset: pocket_stopwatch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial-grade mechanical pocket stopwatch with recessed enamel chronograph dial,
// sweeping hands, fluted crown plunger, swinging bow ring, split pushers, and display plinth.

export const meta = {
    id: 'pocket_stopwatch',
    name: 'Mechanical Pocket Stopwatch',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'timepiece_instrument', 'mechanical_stopwatch'],
    sceneTags: ['stopwatch', 'pocket_watch', 'chronograph', 'timepiece', 'ecommerce', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'brushed_steel', 'obsidian_chrono'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseThickness: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasSplitPushers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vintage Brass Chronograph',
            values: { colorway: 'vintage_brass', accentColor: '', caseThickness: 0.24, hasDisplayStand: true, hasSplitPushers: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Slim Steel',
            values: { colorway: 'brushed_steel', accentColor: '', caseThickness: 0.18, hasDisplayStand: false, hasSplitPushers: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Master Chronometer',
            values: { colorway: 'vintage_brass', accentColor: '', caseThickness: 0.32, hasDisplayStand: true, hasSplitPushers: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Luminous Night Chrono',
            values: { colorway: 'obsidian_chrono', accentColor: '#00E5FF', caseThickness: 0.26, hasDisplayStand: true, hasSplitPushers: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Track Timer',
            values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', caseThickness: 0.22, hasDisplayStand: true, hasSplitPushers: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['vintage_brass_compass', 'mechanical_desk_metronome', 'analog_field_chronometer', 'luxury_leather_watch_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'brushed_steel', 'obsidian_chrono'], 'vintage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseThickness = clamp(options.caseThickness, 0.18, 0.32, 0.24);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasSplitPushers = options.hasSplitPushers !== undefined ? Boolean(options.hasSplitPushers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseThickness, hasDisplayStand, hasSplitPushers, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: {
            body: '#D4A24C',
            trim: '#E8C574',
            grip: '#3B312B',
            plinth: '#6E4726',
            velvet: '#7A2332',
            dialBg: '#FFF6E5',
            dialInk: '#1F242D',
            glow: '#FF9E2C'
        },
        brushed_steel: {
            body: '#B8C4D0',
            trim: '#DCE4EC',
            grip: '#2E333B',
            plinth: '#3A414A',
            velvet: '#233B5E',
            dialBg: '#F4F7FA',
            dialInk: '#1A2029',
            glow: '#C93B4B'
        },
        obsidian_chrono: {
            body: '#353C46',
            trim: '#9BA8B8',
            grip: '#1E2228',
            plinth: '#232830',
            velvet: '#1F2C3D',
            dialBg: '#171C24',
            dialInk: '#E8EFF7',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        rCase: 0.42 * S,
        caseD: caseThickness * S,
        rBezelOuter: 0.426 * S,
        rBezelInner: 0.352 * S,
        rDial: 0.346 * S,
        dialZ: caseThickness * S * 0.20,
        plinthW: 0.78 * S,
        plinthH: 0.145 * S,
        plinthD: 0.56 * S,
        watchCenterY: hasDisplayStand ? (0.145 + 0.145 + 0.42) * S : 0.43 * S,
        rCrownStem: 0.048 * S,
        crownStemH: 0.095 * S,
        rCrownHead: 0.078 * S,
        crownHeadH: 0.068 * S,
        rBow: 0.118 * S,
        rBowTube: 0.017 * S,
        rPusherCollar: 0.044 * S,
        rPusherCap: 0.052 * S,
        pusherAngleRad: 0.62,
        hasDisplayStand,
        hasSplitPushers
    });

    const matCase = makeMat('mat_watch_case', 'primary_surface', {
        color: pal.body, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35, microKind: 'metal'
    });
    const matTrim = makeMat('mat_watch_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.45
    });
    const matGrip = makeMat('mat_watch_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.84, metalness: 0.04, microKind: 'knurled_grip'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'wood_natural', {
        color: pal.plinth, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_watch_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCrystal = makeMat('mat_watch_crystal', 'glass_clear', {
        color: '#DCEFF9', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
    });
    const matHandDark = makeMat('mat_watch_hand_dark', 'metal_hardware', {
        color: pal.dialInk, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.82
    });
    const matGlow = makeMat('mat_watch_lume', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.body);
        if (matByName.mat_watch_trim) matByName.mat_watch_trim.color.set(p.trim);
        if (matByName.mat_watch_grip) matByName.mat_watch_grip.color.set(p.grip);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinth);
        if (matByName.mat_watch_velvet) matByName.mat_watch_velvet.color.set(p.velvet);
        if (matByName.mat_watch_hand_dark) matByName.mat_watch_hand_dark.color.set(p.dialInk);
        if (matByName.mat_watch_lume) {
            matByName.mat_watch_lume.color.set(g);
            setDayEmissive(matByName.mat_watch_lume, g, 0.22);
            setNightEmissive(matByName.mat_watch_lume, g, 1.45);
        }
    });

    const segRound = lodSeg(32, 16);
    const watchGroup = makeGroup('stopwatch_body_group');
    watchGroup.position.set(0, L.watchCenterY, 0);
    animGroup.add(watchGroup);

    // 1. Sculpted Watch Case Body (watertight lathe revolved around +Y, rotated +90 deg X so +Y -> +Z)
    const caseGeo = makeLatheProfile([
        [0, -L.caseD * 0.50],
        [L.rCase * 0.72, -L.caseD * 0.49],
        [L.rCase * 0.91, -L.caseD * 0.40],
        [L.rCase, -L.caseD * 0.16],
        [L.rCase * 0.985, 0],
        [L.rCase, L.caseD * 0.20],
        [L.rBezelOuter - 0.004 * S, L.caseD * 0.30],
        [L.rBezelInner, L.caseD * 0.30],
        [L.rBezelInner, L.dialZ - 0.010 * S],
        [0, L.dialZ - 0.010 * S]
    ], segRound);
    const caseMesh = markNamedPart(makeMesh('stopwatch_case_body', caseGeo, matCase));
    caseMesh.rotation.x = Math.PI * 0.5;
    watchGroup.add(caseMesh);

    // Equatorial knurled grip band around case waist
    const gripBandPts = makeCogPoints(44, L.rCase + 0.010 * S, L.rCase - 0.002 * S, 0.46);
    const gripBandGeo = makeBeveledExtrude(gripBandPts, L.caseD * 0.26, 0.004 * S, { axis: 'z', bevelSegments: 1 });
    const gripBandMesh = markNamedPart(makeMesh('stopwatch_knurled_band', gripBandGeo, matGrip));
    watchGroup.add(gripBandMesh);

    // Front stepped bezel ring (closed counter-clockwise loop for outward normals)
    const bezelGeo = makeLatheProfile([
        [L.rBezelInner, L.caseD * 0.16],
        [L.rBezelOuter - 0.006 * S, L.caseD * 0.16],
        [L.rBezelOuter, L.caseD * 0.33],
        [L.rBezelOuter - 0.012 * S, L.caseD * 0.46],
        [L.rBezelInner + 0.018 * S, L.caseD * 0.49],
        [L.rBezelInner, L.caseD * 0.43],
        [L.rBezelInner, L.caseD * 0.16]
    ], segRound);
    const bezelMesh = markNamedPart(makeMesh('stopwatch_bezel_ring', bezelGeo, matTrim));
    bezelMesh.rotation.x = Math.PI * 0.5;
    watchGroup.add(bezelMesh);

    // 2. Recessed Enamel Chronograph Dial Plate + 512px Circular Decal
    const dialPlateGeo = makeLatheProfile([
        [0, L.dialZ - 0.012 * S],
        [L.rDial, L.dialZ - 0.012 * S],
        [L.rDial, L.dialZ + 0.004 * S],
        [0, L.dialZ + 0.004 * S]
    ], segRound);
    const dialPlateMesh = markNamedPart(makeMesh('stopwatch_dial_plate', dialPlateGeo, matGrip));
    dialPlateMesh.rotation.x = Math.PI * 0.5;
    watchGroup.add(dialPlateMesh);

    const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.48;
        ctx2d.fillStyle = pal.dialBg;
        ctx2d.fillRect(0, 0, w, h);

        // Outer railway track
        ctx2d.strokeStyle = pal.dialInk;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.87, 0, Math.PI * 2);
        ctx2d.stroke();

        // 60 second ticks + 12 bold 5-second numerals
        for (let i = 0; i < 60; i++) {
            const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = rad * (isMajor ? 0.80 : 0.87);
            const r1 = rad * 0.94;
            ctx2d.strokeStyle = isMajor && i === 0 ? glowHex : pal.dialInk;
            ctx2d.lineWidth = isMajor ? 5 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
            ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
            ctx2d.stroke();

            if (isMajor) {
                const label = i === 0 ? '60' : String(i).padStart(2, '0');
                const tx = cx + Math.cos(ang) * rad * 0.69;
                const ty = cy + Math.sin(ang) * rad * 0.69;
                ctx2d.fillStyle = i === 0 ? glowHex : pal.dialInk;
                ctx2d.font = 'bold 28px sans-serif';
                ctx2d.textAlign = 'center';
                ctx2d.textBaseline = 'middle';
                ctx2d.fillText(label, tx, ty, 52);
            }
        }

        // Top 30-minute sub-dial register
        const subCy = cy - rad * 0.36;
        const subR = rad * 0.24;
        ctx2d.strokeStyle = pal.dialInk;
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, subCy, subR, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let m = 0; m < 30; m++) {
            const a = (m / 30) * Math.PI * 2 - Math.PI * 0.5;
            const maj = m % 5 === 0;
            ctx2d.lineWidth = maj ? 3 : 1.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * subR * (maj ? 0.72 : 0.84), subCy + Math.sin(a) * subR * (maj ? 0.72 : 0.84));
            ctx2d.lineTo(cx + Math.cos(a) * subR, subCy + Math.sin(a) * subR);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.dialInk;
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('30', cx, subCy - subR * 0.48, 30);
        ctx2d.fillText('15', cx, subCy + subR * 0.52, 30);

        // Lower chronograph typography
        ctx2d.fillStyle = pal.dialInk;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('CHRONOGRAPH', cx, cy + rad * 0.28, 220);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 16px sans-serif';
        ctx2d.fillText('1/10 SEC · 17 JEWELS', cx, cy + rad * 0.42, 220);
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04, nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });
    mountSurfaceDecal('stopwatch_dial_face', dialPlateMesh, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: watchGroup
    });

    // Raised 3D metallic hour/5-second baton markers & 4 luminous cardinal pips
    const batonGeo = makeRoundedBox(0.014 * S, 0.032 * S, 0.009 * S, 0.003 * S, 1, 2.2);
    const pipGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const rMark = L.rDial * 0.87;
        const mx = Math.sin(ang) * rMark;
        const my = Math.cos(ang) * rMark;
        const isCardinal = i % 3 === 0;
        const mark = makeMesh(`stopwatch_index_${i}`, isCardinal ? pipGeo : batonGeo, isCardinal ? matGlow : matTrim, false);
        mark.position.set(mx, my, L.dialZ + 0.009 * S);
        if (!isCardinal) mark.rotation.z = -ang;
        watchGroup.add(mark);
    }
    batonGeo.dispose();
    pipGeo.dispose();

    // 3. Articulated Chronograph Hands (Zeroed Pivots + Offset Groups)
    const minuteHandPivot = markNamedPart(mountPivotAtLocal('minute_hand_pivot', watchGroup, [0, L.rDial * 0.34, L.dialZ + 0.016 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 0.033, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const minuteHandOffset = makeOffsetGroup(minuteHandPivot, 'minute_hand_offset', [0, 0, -0.55]);
    const minBladeGeo = makeBeveledExtrude([
        [-0.008 * S, -0.020 * S], [0.008 * S, -0.020 * S],
        [0.005 * S, 0.068 * S], [0, 0.082 * S], [-0.005 * S, 0.068 * S]
    ], 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    minuteHandOffset.add(makeMesh('stopwatch_minute_hand', minBladeGeo, matHandDark, false));
    const minCapGeo = makeLatheProfile([[0, -0.004 * S], [0.014 * S, -0.004 * S], [0.012 * S, 0.008 * S], [0, 0.010 * S]], 12);
    const minCap = makeMesh('stopwatch_minute_cap', minCapGeo, matTrim, false);
    minCap.rotation.x = Math.PI * 0.5;
    minuteHandOffset.add(minCap);

    const secondHandPivot = markNamedPart(mountPivotAtLocal('second_hand_pivot', watchGroup, [0, 0, L.dialZ + 0.028 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'], idleMotion: { spinRpm: 1.0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const secondHandOffset = makeOffsetGroup(secondHandPivot, 'second_hand_offset', [0, 0, -0.78]);
    const secBladeGeo = makeBeveledExtrude([
        [-0.012 * S, -0.085 * S], [0.012 * S, -0.085 * S],
        [0.007 * S, 0.225 * S], [0, 0.295 * S], [-0.007 * S, 0.225 * S]
    ], 0.007 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    secondHandOffset.add(makeMesh('stopwatch_second_hand', secBladeGeo, matHandDark, false));
    const secTipGeo = makeBeveledExtrude([
        [-0.012 * S, 0.215 * S], [0.012 * S, 0.215 * S], [0, 0.298 * S]
    ], 0.009 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    secondHandOffset.add(makeMesh('stopwatch_second_lume_tip', secTipGeo, matGlow, false));
    const centerCapGeo = makeLatheProfile([
        [0, -0.008 * S], [0.026 * S, -0.008 * S], [0.024 * S, 0.008 * S], [0.014 * S, 0.015 * S], [0, 0.017 * S]
    ], 16);
    const centerCap = makeMesh('stopwatch_center_pin', centerCapGeo, matTrim, false);
    centerCap.rotation.x = Math.PI * 0.5;
    secondHandOffset.add(centerCap);

    // 4. Domed Sapphire Crystal
    const crystalGeo = makeLatheProfile([
        [0, L.caseD * 0.39],
        [L.rBezelInner + 0.006 * S, L.caseD * 0.39],
        [L.rBezelInner + 0.006 * S, L.caseD * 0.435],
        [L.rBezelInner * 0.72, L.caseD * 0.495],
        [L.rBezelInner * 0.36, L.caseD * 0.528],
        [0, L.caseD * 0.538]
    ], segRound);
    const crystalMesh = markNamedPart(makeMesh('stopwatch_crystal_dome', crystalGeo, matCrystal, false));
    crystalMesh.rotation.x = Math.PI * 0.5;
    watchGroup.add(crystalMesh);

    // 5. Rear Caseback Medallion, Engraving Decal & Perimeter Screws (Back-3/4 Polish)
    const rearMedGeo = makeLatheProfile([
        [0, -L.caseD * 0.528],
        [L.rCase * 0.64, -L.caseD * 0.528],
        [L.rCase * 0.69, -L.caseD * 0.506],
        [L.rCase * 0.69, -L.caseD * 0.485],
        [0, -L.caseD * 0.485]
    ], segRound);
    const rearMedMesh = markNamedPart(makeMesh('stopwatch_caseback_plate', rearMedGeo, matTrim));
    rearMedMesh.rotation.x = Math.PI * 0.5;
    watchGroup.add(rearMedMesh);

    const matRearDecal = makeCanvasDecal('mat_watch_rear_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.body;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.grip;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.grip;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHRONOMETRE', cx, cy - 38, 280);
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('NO. 0482 · 17J', cx, cy + 4, 240);
        ctx2d.font = '18px sans-serif';
        ctx2d.fillText('SHOCK PROTECTED', cx, cy + 46, 260);
    }, { width: 384, height: 384, clipCircle: true, roughness: 0.32, metalness: 0.45 });
    mountSurfaceDecal('stopwatch_rear_engraving', rearMedMesh, matRearDecal, [L.rCase * 1.16, L.rCase * 1.16], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: watchGroup
    });

    const screwGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.012 * S, 8);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const screw = makeMesh(`stopwatch_caseback_screw_${i}`, screwGeo, matGrip, false);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(Math.cos(ang) * L.rCase * 0.76, Math.sin(ang) * L.rCase * 0.76, -L.caseD * 0.472);
        watchGroup.add(screw);
    }
    screwGeo.dispose();

    // 6. Top Crown Collar, Articulated Start/Stop Plunger & Swinging Bow Ring
    const collarGeo = makeLatheProfile([
        [0, -0.022 * S],
        [L.rCrownStem * 1.48, -0.022 * S],
        [L.rCrownStem * 1.38, 0.028 * S],
        [L.rCrownStem * 1.06, 0.048 * S],
        [L.rCrownStem * 1.02, L.crownStemH],
        [0, L.crownStemH]
    ], 20);
    const collarMesh = markNamedPart(makeMesh('stopwatch_crown_collar', collarGeo, matTrim));
    collarMesh.position.set(0, L.rCase - 0.008 * S, 0);
    watchGroup.add(collarMesh);

    const crownPivot = markNamedPart(mountPivotAtLocal('crown_button_pivot', watchGroup, [0, L.rCase + L.crownStemH - 0.012 * S, 0], {
        role: 'plunger_button', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.028 * S, 0] }
    }));
    const crownKnurlPts = makeCogPoints(20, L.rCrownHead, L.rCrownHead * 0.89, 0.48);
    const crownKnurlGeo = makeBeveledExtrude(crownKnurlPts, L.crownHeadH * 0.68, 0.005 * S, { axis: 'y', bevelSegments: 2 });
    const crownKnurlMesh = makeMesh('stopwatch_crown_fluted', crownKnurlGeo, matTrim);
    crownKnurlMesh.position.set(0, L.crownHeadH * 0.42, 0);
    const crownCapGeo = makeLatheProfile([
        [0, 0], [L.rCrownHead * 0.90, 0], [L.rCrownHead * 0.86, 0.022 * S], [L.rCrownHead * 0.55, 0.036 * S], [0, 0.040 * S]
    ], 20);
    const crownCapMesh = makeMesh('stopwatch_crown_cap', crownCapGeo, matCase);
    crownCapMesh.position.set(0, L.crownHeadH * 0.68, 0);
    crownPivot.add(crownKnurlMesh, crownCapMesh);

    // Swinging Pendant Bow Ring
    const bowPivot = markNamedPart(mountPivotAtLocal('bow_ring_pivot', watchGroup, [0, L.rCase + L.crownStemH * 0.64, 0], {
        role: 'hinge_bow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 75] }
    }));
    const bowOffset = makeOffsetGroup(bowPivot, 'bow_ring_offset', [-0.14, 0, 0]);
    const bowPts = [];
    for (let i = 0; i <= 14; i++) {
        const u = i / 14;
        const ang = Math.PI * (1.14 - u * 1.28);
        bowPts.push([Math.cos(ang) * L.rBow, Math.sin(ang) * L.rBow + L.rBow * 0.66, 0]);
    }
    const bowGeo = makeTaperedTube(bowPts, L.rBowTube, 18, 8, { widthHint: [0, 0, 1], capEnds: true });
    bowOffset.add(markNamedPart(makeMesh('stopwatch_bow_ring', bowGeo, matTrim)));
    const pinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.040 * S, 10);
    for (const sx of [-1, 1]) {
        const ferrule = makeMesh(`stopwatch_bow_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matCase);
        ferrule.rotation.z = Math.PI * 0.5;
        ferrule.position.set(sx * (L.rCrownStem * 1.05), 0, 0);
        bowOffset.add(ferrule);
    }
    pinGeo.dispose();

    // 7. Dual Angled Split/Reset Pushers (Structure Knob)
    if (L.hasSplitPushers) {
        const pusherGuardGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rPusherCollar * 1.28, -0.024 * S],
            [L.rPusherCollar * 1.05, 0.022 * S], [L.rPusherCollar * 0.85, 0.044 * S], [0, 0.044 * S]
        ], 16);
        const pusherCapGeo = makeLatheProfile([
            [0, 0.036 * S], [L.rPusherCap * 0.55, 0.036 * S], [L.rPusherCap * 0.55, 0.068 * S],
            [L.rPusherCap, 0.072 * S], [L.rPusherCap, 0.098 * S], [L.rPusherCap * 0.72, 0.112 * S], [0, 0.116 * S]
        ], 16);
        for (const sx of [-1, 1]) {
            const pGroup = makeGroup(`stopwatch_pusher_${sx > 0 ? 'l' : 'r'}`);
            const ang = sx * L.pusherAngleRad;
            pGroup.position.set(Math.sin(ang) * (L.rCase - 0.008 * S), Math.cos(ang) * (L.rCase - 0.008 * S), 0);
            pGroup.rotation.z = -ang;
            pGroup.add(
                makeMesh(`stopwatch_pusher_guard_${sx > 0 ? 'l' : 'r'}`, pusherGuardGeo, matTrim),
                makeMesh(`stopwatch_pusher_cap_${sx > 0 ? 'l' : 'r'}`, pusherCapGeo, sx > 0 ? matCase : matGrip)
            );
            watchGroup.add(pGroup);
        }
        pusherGuardGeo.dispose();
        pusherCapGeo.dispose();
    }

    // 8. Display Plinth, Velvet Cradle & Engraved Front Spec Plaque (Structure Knob)
    if (L.hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('stopwatch_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stopwatch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
                foot.position.set(sx * L.plinthW * 0.39, 0.012 * S, sz * L.plinthD * 0.36);
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Brass pedestal stem & U-cradle hugging the lower watch arc
        const stemGeo = makeLatheProfile([
            [0, 0], [0.155 * S, 0], [0.145 * S, 0.028 * S],
            [0.088 * S, 0.048 * S], [0.078 * S, 0.145 * S], [0.120 * S, 0.165 * S], [0, 0.165 * S]
        ], 20);
        const stemMesh = markNamedPart(makeMesh('stopwatch_stand_stem', stemGeo, matTrim));
        stemMesh.position.set(0, L.plinthH + 0.006 * S, 0);
        animGroup.add(stemMesh);

        const cradlePts = [];
        for (let i = 0; i <= 12; i++) {
            const u = i / 12;
            const ang = -Math.PI * 0.80 + u * Math.PI * 0.60;
            cradlePts.push([Math.cos(ang) * (L.rCase + 0.026 * S), L.watchCenterY + Math.sin(ang) * (L.rCase + 0.026 * S), 0]);
        }
        const cradleGeo = makeTaperedTube(cradlePts, 0.026 * S, 16, 8, { widthHint: [0, 0, 1], aspect: 1.85, profile: 'strap', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('stopwatch_cradle_fork', cradleGeo, matCase)));

        const velvetPts = [];
        for (let i = 0; i <= 10; i++) {
            const u = i / 10;
            const ang = -Math.PI * 0.76 + u * Math.PI * 0.52;
            velvetPts.push([Math.cos(ang) * (L.rCase + 0.004 * S), L.watchCenterY + Math.sin(ang) * (L.rCase + 0.004 * S), 0]);
        }
        const velvetGeo = makeTaperedTube(velvetPts, 0.018 * S, 14, 8, { widthHint: [0, 0, 1], aspect: 1.95, profile: 'strap', capEnds: true });
        animGroup.add(makeMesh('stopwatch_cradle_velvet', velvetGeo, matVelvet));

        // Front spec plaque cleanly mounted on plinth +Z face
        const plaqueBezel = markNamedPart(makeMesh('stopwatch_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.5), matTrim));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151921';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CHRONOGRAPH · 1/10s', w * 0.5, h * 0.38, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('MECHANICAL PRECISION', w * 0.5, h * 0.72, w - 48);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
        });
        mountSurfaceDecal('stopwatch_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    } else {
        const bumper = makeMesh('stopwatch_bottom_bumper', makeRoundedBox(0.18 * S, 0.032 * S, L.caseD * 0.68, 0.012 * S, 2, 2.4), matGrip);
        bumper.position.set(0, L.watchCenterY - L.rCase - 0.002 * S, 0);
        animGroup.add(bumper);
    }

    // 9. Standard Sockets & Analytical Collider
    addSocket('label_anchor', animGroup, [0, L.watchCenterY + L.rCase + L.crownStemH + L.rBow * 1.95, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_grip', animGroup, [0, L.watchCenterY, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_stopwatch_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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