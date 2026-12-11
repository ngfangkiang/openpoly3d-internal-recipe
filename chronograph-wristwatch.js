// Asset: chronograph_wristwatch | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'chronograph_wristwatch',
    name: 'Chronograph Wristwatch',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'commercial_product'],
    sceneTags: ['watch', 'wristwatch', 'chronograph', 'ecommerce', 'luxury', 'product', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_cobalt', options: ['steel_cobalt', 'rose_gold_obsidian', 'titanium_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseDiameter: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.52, step: 0.04 },
        strapStyle: { type: 'select', group: 'structure', default: 'metal_bracelet', options: ['metal_bracelet', 'leather_strap'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Steel Cobalt Chrono',
            values: { colorway: 'steel_cobalt', accentColor: '', caseDiameter: 0.44, strapStyle: 'metal_bracelet', hasPedestal: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimal Leather Field',
            values: { colorway: 'titanium_emerald', accentColor: '', caseDiameter: 0.36, strapStyle: 'leather_strap', hasPedestal: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Rose Gold Edition',
            values: { colorway: 'rose_gold_obsidian', accentColor: '', caseDiameter: 0.52, strapStyle: 'metal_bracelet', hasPedestal: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Super-LumiNova Night',
            values: { colorway: 'steel_cobalt', accentColor: '#00E5FF', caseDiameter: 0.48, strapStyle: 'metal_bracelet', hasPedestal: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Dress Leather Showcase',
            values: { colorway: 'rose_gold_obsidian', accentColor: '#FF9E2C', caseDiameter: 0.44, strapStyle: 'leather_strap', hasPedestal: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['luxury_watch_winder_box', 'wireless_studio_headphones', 'minimalist_desk_clock', 'smart_ring_charging_dock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_cobalt', 'rose_gold_obsidian', 'titanium_emerald'], 'steel_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseDiameter = clamp(options.caseDiameter, 0.36, 0.52, 0.44);
    const strapStyle = pick(options.strapStyle, ['metal_bracelet', 'leather_strap'], 'metal_bracelet');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseDiameter, strapStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        steel_cobalt: {
            caseHex: '#C2CDD8',
            bezelHex: '#1D3557',
            brassHex: '#D4A24C',
            dialBg: '#122640',
            dialRing: '#2A4E7C',
            leatherHex: '#3A281E',
            cushionHex: '#252B36',
            plinthHex: '#1E232B',
            lumeHex: '#00E5FF',
            labelTitle: 'CHRONOGRAPH 300M'
        },
        rose_gold_obsidian: {
            caseHex: '#D8A48F',
            bezelHex: '#1C1E24',
            brassHex: '#E3B963',
            dialBg: '#15171D',
            dialRing: '#353945',
            leatherHex: '#4E2D1E',
            cushionHex: '#2C2224',
            plinthHex: '#211E1D',
            lumeHex: '#FF9E2C',
            labelTitle: 'CALIBRE ROSE 18K'
        },
        titanium_emerald: {
            caseHex: '#8E99A4',
            bezelHex: '#174A38',
            brassHex: '#C7B07B',
            dialBg: '#0E3326',
            dialRing: '#1E5B45',
            leatherHex: '#5A3A22',
            cushionHex: '#222D2A',
            plinthHex: '#20262A',
            lumeHex: '#42F59B',
            labelTitle: 'TITANIUM GMT PRO'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_cobalt;
    const lumeHex = resolveHex(accentColor, pal.lumeHex);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const rCase = caseDiameter * 0.5 * S;
    const caseDepth = 0.118 * S;
    const rBezelOuter = rCase * 0.96;
    const rBezelInner = rCase * 0.77;
    const rDial = rBezelInner * 1.03;
    const strapW = rCase * 0.90;
    const loopRy = rCase * 1.12;
    const loopDepth = rCase * 2.15;
    const plinthW = 0.76 * S;
    const plinthH = 0.13 * S;
    const plinthD = 0.68 * S;
    const standH = 0.22 * S;
    const watchCenterY = hasPedestal ? (plinthH + standH + loopRy * 0.88) : (loopRy + 0.03 * S);

    const L = strictLayout({
        S, rCase, caseDepth, rBezelOuter, rBezelInner, rDial,
        strapW, loopRy, loopDepth, plinthW, plinthH, plinthD, standH, watchCenterY,
        dialZ: caseDepth * 0.30,
        backPlateZ: -caseDepth * 0.32,
        watchTiltX: -0.24,
        rCrown: 0.044 * S,
        rPusher: 0.026 * S
    });

    const matCase = makeMat('mat_watch_case', 'metal_hardware', {
        color: pal.caseHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35
    });
    const matBezel = makeMat('mat_watch_bezel', 'secondary_trim', {
        color: pal.bezelHex, roughness: 0.26, metalness: 0.44, hdrMetalness: 0.78, hdrClearcoat: 0.65
    });
    const matBrass = makeMat('mat_watch_brass', 'metal_hardware', {
        color: pal.brassHex, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
    });
    const matDarkMetal = makeMat('mat_watch_dark_metal', 'metal_hardware', {
        color: '#2B313A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_watch_leather', 'primary_surface', {
        color: pal.leatherHex, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCushion = makeMat('mat_watch_cushion', 'cloth_accent', {
        color: pal.cushionHex, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'stone_mineral', {
        color: pal.plinthHex, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_watch_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.24, depthWrite: false
    });
    const matRuby = makeMat('mat_watch_ruby', 'glass_clear', {
        color: '#D6284F', roughness: 0.12, metalness: 0.16, emissive: '#7A1128', emissiveIntensity: 0.22
    });
    const matLume = makeMat('mat_watch_lume', 'emissive_core', {
        color: '#F2FAFC', roughness: 0.14, metalness: 0.06,
        emissive: lumeHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: lumeHex, dayEmissiveIntensity: 0.18,
        nightEmissive: lumeHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_cobalt;
        const g = rHex(applied.accentColor, p.lumeHex);
        if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.caseHex);
        if (matByName.mat_watch_bezel) matByName.mat_watch_bezel.color.set(p.bezelHex);
        if (matByName.mat_watch_brass) matByName.mat_watch_brass.color.set(p.brassHex);
        if (matByName.mat_watch_leather) matByName.mat_watch_leather.color.set(p.leatherHex);
        if (matByName.mat_watch_cushion) matByName.mat_watch_cushion.color.set(p.cushionHex);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinthHex);
        if (matByName.mat_watch_lume) {
            setDayEmissive(matByName.mat_watch_lume, g, 0.18);
            setNightEmissive(matByName.mat_watch_lume, g, 1.55);
        }
    });

    const watchGroup = makeGroup('watch_assembly');
    watchGroup.position.set(0, L.watchCenterY, L.loopDepth * 0.26);
    watchGroup.rotation.x = L.watchTiltX;
    animGroup.add(watchGroup);

    const caseSeg = lodSeg(28, 18);
    const caseProfile = [
        [0, -L.caseDepth * 0.48],
        [L.rCase * 0.84, -L.caseDepth * 0.48],
        [L.rCase * 0.96, -L.caseDepth * 0.34],
        [L.rCase * 1.00, -L.caseDepth * 0.12],
        [L.rCase * 0.97, 0],
        [L.rCase * 1.00, L.caseDepth * 0.14],
        [L.rCase * 0.95, L.caseDepth * 0.32],
        [L.rBezelInner * 0.96, L.caseDepth * 0.32],
        [0, L.caseDepth * 0.32]
    ];
    const caseMid = markNamedPart(makeMesh('watch_case_mid', makeLatheProfile(caseProfile, caseSeg, null, 38), matCase));
    caseMid.rotation.x = Math.PI * 0.5;
    watchGroup.add(caseMid);

    const bezelProfile = [
        [L.rBezelInner * 0.98, L.caseDepth * 0.28],
        [L.rBezelOuter * 1.01, L.caseDepth * 0.28],
        [L.rBezelOuter * 1.02, L.caseDepth * 0.44],
        [L.rBezelOuter * 0.94, L.caseDepth * 0.54],
        [L.rBezelInner * 1.02, L.caseDepth * 0.54],
        [L.rBezelInner * 0.96, L.caseDepth * 0.34],
        [L.rBezelInner * 0.98, L.caseDepth * 0.28]
    ];
    const bezelRing = markNamedPart(makeMesh('watch_bezel_ring', makeLatheProfile(bezelProfile, caseSeg, null, 32), matCase));
    bezelRing.rotation.x = Math.PI * 0.5;
    watchGroup.add(bezelRing);

    const rBezelMid = (L.rBezelOuter * 0.95 + L.rBezelInner * 1.03) * 0.5;
    const bezelInsertTube = (L.rBezelOuter * 0.95 - L.rBezelInner * 1.03) * 0.48;
    const bezelInsertGeo = new THREE.TorusGeometry(rBezelMid, bezelInsertTube, 8, caseSeg);
    const bezelInsert = markNamedPart(makeMesh('watch_bezel_insert', bezelInsertGeo, matBezel));
    bezelInsert.scale.set(1, 1, 0.36);
    bezelInsert.position.set(0, 0, L.caseDepth * 0.535);
    watchGroup.add(bezelInsert);
    bezelInsertGeo.dispose();

    const bezelPip = makeMesh('watch_bezel_lume_pip', new THREE.SphereGeometry(0.014 * S, 8, 6), matLume, false);
    bezelPip.position.set(0, rBezelMid, L.caseDepth * 0.555);
    watchGroup.add(bezelPip);

    const lugGeo = makeRoundedBox(0.056 * S, 0.135 * S, 0.088 * S, 0.014 * S, 2, roleProfile.smoothness);
    const lugX = L.strapW * 0.5 + 0.024 * S;
    const lugY = L.rCase * 0.98;
    for (const sy of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const lug = makeMesh(`watch_lug_${sy > 0 ? 't' : 'b'}_${sx > 0 ? 'r' : 'l'}`, lugGeo, matCase);
            lug.position.set(sx * lugX, sy * lugY, -0.024 * S);
            lug.rotation.x = sy * 0.32;
            lug.rotation.z = -sx * sy * 0.08;
            watchGroup.add(lug);
        }
        const pinGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.strapW + 0.04 * S, 8);
        const pin = makeMesh(`watch_spring_bar_${sy > 0 ? 'top' : 'bot'}`, pinGeo, matDarkMetal);
        pin.rotation.z = Math.PI * 0.5;
        pin.position.set(0, sy * (L.rCase * 1.07), -0.044 * S);
        watchGroup.add(pin);
        pinGeo.dispose();
    }
    lugGeo.dispose();

    const guardGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.072 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sy of [-1, 1]) {
        const guard = makeMesh(`watch_crown_guard_${sy > 0 ? 't' : 'b'}`, guardGeo, matCase);
        guard.position.set(L.rCase * 0.98, sy * 0.050 * S, -0.004 * S);
        guard.rotation.z = -sy * 0.22;
        watchGroup.add(guard);
    }
    guardGeo.dispose();

    const crownProfile = [
        [0, 0],
        [L.rCrown * 0.58, 0],
        [L.rCrown * 0.58, 0.022 * S],
        [L.rCrown * 0.96, 0.028 * S],
        [L.rCrown * 1.02, 0.046 * S],
        [L.rCrown * 0.96, 0.068 * S],
        [L.rCrown * 0.72, 0.076 * S],
        [0, 0.076 * S]
    ];
    const crownMesh = markNamedPart(makeMesh('watch_winding_crown', makeLatheProfile(crownProfile, 16, null, 28), matBrass));
    crownMesh.rotation.z = -Math.PI * 0.5;
    crownMesh.position.set(L.rCase * 0.94, 0, -0.004 * S);
    watchGroup.add(crownMesh);

    const crownCap = makeMesh('watch_crown_medallion', new THREE.SphereGeometry(L.rCrown * 0.42, 8, 6), matBezel);
    crownCap.scale.set(0.35, 1, 1);
    crownCap.position.set(L.rCase * 0.94 + 0.074 * S, 0, -0.004 * S);
    watchGroup.add(crownCap);

    const pusherProfile = [
        [0, 0],
        [L.rPusher * 0.68, 0],
        [L.rPusher * 0.68, 0.036 * S],
        [L.rPusher * 1.04, 0.040 * S],
        [L.rPusher * 1.00, 0.064 * S],
        [L.rPusher * 0.78, 0.070 * S],
        [0, 0.070 * S]
    ];
    const pusherGeo = makeLatheProfile(pusherProfile, 12, null, 30);
    for (const [idx, deg] of [30, -30].entries()) {
        const rad = (deg * Math.PI) / 180;
        const pusher = markNamedPart(makeMesh(`watch_chrono_pusher_${idx === 0 ? 'start' : 'reset'}`, pusherGeo, matCase));
        pusher.position.set(Math.cos(rad) * L.rCase * 0.94, Math.sin(rad) * L.rCase * 0.94, -0.004 * S);
        pusher.rotation.z = rad - Math.PI * 0.5;
        watchGroup.add(pusher);
    }
    pusherGeo.dispose();

    const dialPlateGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.016 * S, caseSeg);
    const dialPlate = markNamedPart(makeMesh('watch_dial_plate', dialPlateGeo, matBezel));
    dialPlate.rotation.x = Math.PI * 0.5;
    dialPlate.position.set(0, 0, L.dialZ);
    watchGroup.add(dialPlate);
    dialPlateGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_watch_dial_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        const grad = ctx2d.createRadialGradient(cx, cy * 0.88, r * 0.08, cx, cy, r);
        grad.addColorStop(0, pal.dialRing);
        grad.addColorStop(1, pal.dialBg);
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = 'rgba(255,255,255,0.68)';
        for (let i = 0; i < 60; i++) {
            const a = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
            const isMajor = i % 5 === 0;
            const r0 = isMajor ? r * 0.84 : r * 0.90;
            const r1 = r * 0.96;
            ctx2d.lineWidth = isMajor ? 4 : 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx2d.stroke();
        }

        const subCenters = [
            [cx - r * 0.42, cy],
            [cx + r * 0.42, cy],
            [cx, cy + r * 0.42]
        ];
        for (const [sx, sy] of subCenters) {
            const sr = r * 0.22;
            ctx2d.fillStyle = 'rgba(8,12,18,0.58)';
            ctx2d.beginPath();
            ctx2d.arc(sx, sy, sr, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.brassHex;
            ctx2d.lineWidth = 3;
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FFFFFF';
            ctx2d.lineWidth = 2.5;
            ctx2d.beginPath();
            ctx2d.moveTo(sx, sy);
            ctx2d.lineTo(sx + sr * 0.52, sy - sr * 0.44);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OPENPOLY', cx, cy - r * 0.46, r * 0.9);
        ctx2d.fillStyle = pal.brassHex;
        ctx2d.font = '600 18px sans-serif';
        ctx2d.fillText('CHRONOGRAPH', cx, cy - r * 0.34, r * 0.85);

        ctx2d.fillStyle = '#0D121A';
        ctx2d.fillRect(cx + r * 0.34, cy + r * 0.28, 44, 34);
        ctx2d.strokeStyle = pal.brassHex;
        ctx2d.lineWidth = 2.5;
        ctx2d.strokeRect(cx + r * 0.34, cy + r * 0.28, 44, 34);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('06', cx + r * 0.34 + 22, cy + r * 0.28 + 25, 38);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.14 });

    const dialDecalSize = L.rDial * 1.82;
    mountSurfaceDecal('watch_dial_face', dialPlate, matDialDecal, [dialDecalSize, dialDecalSize], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: watchGroup
    });

    const batonGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.009 * S, 0.003 * S, 1, 2.3);
    const batonMajorGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.011 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        const isMajor = i % 3 === 0;
        const rIdx = L.rDial * 0.77;
        const idxMesh = makeMesh(`watch_hour_index_${i}`, isMajor ? batonMajorGeo : batonGeo, isMajor ? matLume : matBrass, false);
        idxMesh.position.set(Math.sin(ang) * rIdx, Math.cos(ang) * rIdx, L.dialZ + 0.015 * S);
        idxMesh.rotation.z = -ang;
        watchGroup.add(idxMesh);
    }
    batonGeo.dispose();
    batonMajorGeo.dispose();

    const hourHandLen = L.rDial * 0.54;
    const hourHandGeo = makeRoundedBox(0.020 * S, hourHandLen, 0.007 * S, 0.003 * S, 1, 2.2);
    hourHandGeo.translate(0, hourHandLen * 0.38, 0);
    const hourHand = markNamedPart(makeMesh('watch_hand_hour', hourHandGeo, matBrass, false));
    hourHand.position.set(0, 0, L.dialZ + 0.022 * S);
    hourHand.rotation.z = 0.88;
    watchGroup.add(hourHand);

    const minHandLen = L.rDial * 0.78;
    const minHandGeo = makeRoundedBox(0.015 * S, minHandLen, 0.007 * S, 0.003 * S, 1, 2.2);
    minHandGeo.translate(0, minHandLen * 0.40, 0);
    const minHand = markNamedPart(makeMesh('watch_hand_minute', minHandGeo, matCase, false));
    minHand.position.set(0, 0, L.dialZ + 0.032 * S);
    minHand.rotation.z = -1.04;
    watchGroup.add(minHand);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', watchGroup, [0, 0, L.dialZ + 0.042 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 1, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const secHandLen = L.rDial * 0.88;
    const secHandGeo = makeRoundedBox(0.008 * S, secHandLen, 0.005 * S, 0.002 * S, 1, 2.2);
    secHandGeo.translate(0, secHandLen * 0.34, 0);
    corePivot.add(makeMesh('watch_hand_seconds', secHandGeo, matLume, false));
    const pinionCap = makeMesh('watch_hand_pinion', new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.014 * S, 10), matBrass, false);
    pinionCap.rotation.x = Math.PI * 0.5;
    corePivot.add(pinionCap);

    const crystalProfile = [
        [L.rBezelInner * 1.01, L.caseDepth * 0.48],
        [L.rBezelInner * 0.92, L.caseDepth * 0.57],
        [L.rBezelInner * 0.55, L.caseDepth * 0.63],
        [0, L.caseDepth * 0.65]
    ];
    const frontCrystal = markNamedPart(makeMesh('watch_sapphire_crystal', makeLatheProfile(crystalProfile, caseSeg, null, 60), matGlass, false));
    frontCrystal.rotation.x = Math.PI * 0.5;
    watchGroup.add(frontCrystal);

    const backRingProfile = [
        [L.rBezelInner * 0.90, -L.caseDepth * 0.44],
        [L.rCase * 0.88, -L.caseDepth * 0.44],
        [L.rCase * 0.84, -L.caseDepth * 0.55],
        [L.rBezelInner * 0.92, -L.caseDepth * 0.55],
        [L.rBezelInner * 0.90, -L.caseDepth * 0.44]
    ];
    const backRing = markNamedPart(makeMesh('watch_caseback_ring', makeLatheProfile(backRingProfile, caseSeg, null, 34), matCase));
    backRing.rotation.x = Math.PI * 0.5;
    watchGroup.add(backRing);

    const screwGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const rScrew = (L.rCase * 0.84 + L.rBezelInner * 0.92) * 0.5;
        const screw = makeMesh(`watch_caseback_screw_${i}`, screwGeo, matBrass, false);
        screw.rotation.x = Math.PI * 0.5;
        screw.position.set(Math.cos(a) * rScrew, Math.sin(a) * rScrew, -L.caseDepth * 0.548);
        watchGroup.add(screw);
    }
    screwGeo.dispose();

    const movementPlateGeo = new THREE.CylinderGeometry(L.rBezelInner * 0.94, L.rBezelInner * 0.94, 0.018 * S, caseSeg);
    const movementPlate = makeMesh('watch_movement_bridge', movementPlateGeo, matDarkMetal, false);
    movementPlate.rotation.x = Math.PI * 0.5;
    movementPlate.position.set(0, 0, L.backPlateZ);
    watchGroup.add(movementPlate);
    movementPlateGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.056 * S, 0.043 * S, 0.46), 0.014 * S, 0.002 * S, { bevelSegments: 1 }));
    const cogMesh = makeMesh('watch_movement_gear', cogGeo, matBrass, false);
    cogMesh.position.set(-0.048 * S, 0.044 * S, L.backPlateZ - 0.014 * S);
    watchGroup.add(cogMesh);

    const jewelGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [idx, pt] of [[-0.048, 0.044], [0.052, 0.036], [0.022, -0.056]].entries()) {
        const jewel = makeMesh(`watch_movement_ruby_${idx}`, jewelGeo, matRuby, false);
        jewel.position.set(pt[0] * S, pt[1] * S, L.backPlateZ - 0.018 * S);
        watchGroup.add(jewel);
    }
    jewelGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', watchGroup, [0, 0, L.backPlateZ - 0.032 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 8, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rRotor = L.rBezelInner * 0.82;
    const rotorPts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const a = Math.PI + (i / 10) * Math.PI;
        rotorPts.push([Math.cos(a) * rRotor, Math.sin(a) * rRotor]);
    }
    const rotorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rotorPts, 0.014 * S, 0.003 * S, { bevelSegments: 1 }));
    rotorPivot.add(makeMesh('watch_oscillating_rotor', rotorGeo, matBrass, false));
    const rotorHub = makeMesh('watch_rotor_hub', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.020 * S, 10), matCase, false);
    rotorHub.rotation.x = Math.PI * 0.5;
    rotorPivot.add(rotorHub);

    const rearGlassGeo = new THREE.CylinderGeometry(L.rBezelInner * 0.90, L.rBezelInner * 0.90, 0.008 * S, caseSeg);
    const rearGlass = makeMesh('watch_caseback_glass', rearGlassGeo, matGlass, false);
    rearGlass.rotation.x = Math.PI * 0.5;
    rearGlass.position.set(0, 0, -L.caseDepth * 0.53);
    watchGroup.add(rearGlass);
    rearGlassGeo.dispose();

    const evalStrapPoint = (u) => {
        const theta = -Math.PI * 0.34 + u * (Math.PI * 1.68);
        const y = Math.cos(theta) * L.loopRy;
        const z = -L.loopDepth * 0.50 + Math.sin(theta) * (L.loopDepth * 0.50);
        return [0, y, z];
    };

    if (strapStyle === 'metal_bracelet') {
        const linkCount = 14;
        const linkGeo = makeRoundedBox(L.strapW, 0.056 * S, 0.024 * S, 0.006 * S, 1, roleProfile.smoothness);
        const centerLinkGeo = makeRoundedBox(L.strapW * 0.36, 0.048 * S, 0.029 * S, 0.005 * S, 1, roleProfile.smoothness);
        for (let i = 0; i < linkCount; i++) {
            const u0 = (i + 0.5) / linkCount;
            const uA = Math.max(0, u0 - 0.02);
            const uB = Math.min(1, u0 + 0.02);
            const p = evalStrapPoint(u0);
            const pA = evalStrapPoint(uA);
            const pB = evalStrapPoint(uB);
            const dy = pB[1] - pA[1];
            const dz = pB[2] - pA[2];
            const pitch = Math.atan2(dz, dy);

            const link = makeMesh(`watch_bracelet_link_${i}`, linkGeo, matCase);
            link.position.set(p[0], p[1], p[2]);
            link.rotation.x = pitch;
            watchGroup.add(link);

            const cLink = makeMesh(`watch_bracelet_center_${i}`, centerLinkGeo, matBrass);
            cLink.position.set(p[0], p[1], p[2]);
            cLink.rotation.x = pitch;
            watchGroup.add(cLink);
        }
        linkGeo.dispose();
        centerLinkGeo.dispose();

        const claspMesh = markNamedPart(makeMesh('watch_deployment_clasp', makeRoundedBox(L.strapW * 1.08, 0.13 * S, 0.036 * S, 0.009 * S, 2, roleProfile.smoothness), matCase));
        claspMesh.position.set(0, 0, -L.loopDepth - 0.006 * S);
        watchGroup.add(claspMesh);
        for (const sx of [-1, 1]) {
            const cBtn = makeMesh(`watch_clasp_button_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.022 * S, 0.005 * S, 1, 2.3), matBrass);
            cBtn.position.set(sx * (L.strapW * 0.56), 0, -L.loopDepth - 0.006 * S);
            watchGroup.add(cBtn);
        }
    } else {
        const strapPts = [];
        const samples = 24;
        for (let i = 0; i <= samples; i++) {
            strapPts.push(evalStrapPoint(i / samples));
        }
        const strapGeo = makeTaperedTube(strapPts, L.strapW * 0.5, lodSeg(28, 18), 10, {
            profile: 'strap', aspect: 0.14, widthHint: [1, 0, 0], capEnds: true
        });
        const leatherBand = markNamedPart(makeMesh('watch_leather_strap', strapGeo, matLeather));
        watchGroup.add(leatherBand);

        const keeperGeo = makeRoundedBox(L.strapW * 1.08, 0.038 * S, 0.036 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const [idx, uK] of [0.38, 0.62].entries()) {
            const kp = evalStrapPoint(uK);
            const keeper = makeMesh(`watch_strap_keeper_${idx}`, keeperGeo, matLeather);
            keeper.position.set(kp[0], kp[1], kp[2]);
            watchGroup.add(keeper);
        }
        keeperGeo.dispose();

        const buckleFrame = markNamedPart(makeMesh('watch_tang_buckle', makeRoundedBox(L.strapW * 1.12, 0.088 * S, 0.038 * S, 0.010 * S, 2, roleProfile.smoothness), matBrass));
        buckleFrame.position.set(0, 0, -L.loopDepth - 0.006 * S);
        watchGroup.add(buckleFrame);
        const buckleTongue = makeMesh('watch_buckle_tang', makeRoundedBox(0.018 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.2), matCase);
        buckleTongue.position.set(0, 0, -L.loopDepth - 0.024 * S);
        watchGroup.add(buckleTongue);
    }

    if (hasPedestal) {
        const cushion = markNamedPart(makeMesh('watch_velvet_cushion', makeRoundedBox(L.strapW * 1.06, L.loopRy * 1.72, L.loopDepth * 0.86, 0.052 * S, 3, 2.5), matCushion));
        cushion.position.set(0, 0, -L.loopDepth * 0.50);
        watchGroup.add(cushion);

        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const plinthCollar = makeMesh('showcase_plinth_trim', makeRoundedBox(L.plinthW * 0.86, 0.026 * S, L.plinthD * 0.84, 0.010 * S, 2, 2.5), matBrass);
        plinthCollar.position.set(0, L.plinthH + 0.011 * S, 0);
        animGroup.add(plinthCollar);

        const footGeo = makeRoundedBox(0.10 * S, 0.024 * S, 0.10 * S, 0.008 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCase);
                foot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const standStem = markNamedPart(makeMesh('showcase_stand_pillar', makeRoundedBox(0.13 * S, L.standH + 0.08 * S, 0.14 * S, 0.024 * S, 2, 2.5), matCase));
        standStem.position.set(0, L.plinthH + L.standH * 0.5 + 0.02 * S, -0.04 * S);
        animGroup.add(standStem);

        const standSaddle = makeMesh('showcase_stand_cradle', makeRoundedBox(L.strapW * 0.72, 0.048 * S, 0.22 * S, 0.014 * S, 2, 2.5), matDarkMetal);
        standSaddle.position.set(0, L.plinthH + L.standH + 0.02 * S, -0.03 * S);
        standSaddle.rotation.x = L.watchTiltX;
        animGroup.add(standSaddle);

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.36 * S, 0.092 * S, 0.042 * S, 0.010 * S, 2, 2.6), matBrass));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11151C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brassHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.52, w - 64);
            ctx2d.fillStyle = lumeHex;
            ctx2d.font = '600 20px sans-serif';
            ctx2d.fillText('SWISS AUTOMATIC · SAPPHIRE', w * 0.5, h * 0.78, w - 64);
        }, {
            width: 512, height: 144,
            dayEmissive: lumeHex, dayEmissiveIntensity: 0.16,
            nightEmissive: lumeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, L.watchCenterY + L.rCase + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_wristwatch_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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