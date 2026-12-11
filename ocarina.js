// Asset: ocarina | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'ocarina',
    name: 'Celestial Ocarina',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_relic'],
    sceneTags: ['ocarina', 'instrument', 'music', 'relic', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'celestial_cobalt', options: ['celestial_cobalt', 'terracotta_clay', 'jade_porcelain'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chamberFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.20, step: 0.06 },
        hasCradleStand: { type: 'boolean', group: 'structure', default: true },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Celestial Cobalt', values: { finish: 'celestial_cobalt', accentColor: '', chamberFullness: 1.0, hasCradleStand: true, hasSilkTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Clay', values: { finish: 'terracotta_clay', accentColor: '', chamberFullness: 0.84, hasCradleStand: false, hasSilkTassel: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Jade Showcase', values: { finish: 'jade_porcelain', accentColor: '', chamberFullness: 1.18, hasCradleStand: true, hasSilkTassel: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Nocturne', values: { finish: 'celestial_cobalt', accentColor: '#00E5FF', chamberFullness: 1.06, hasCradleStand: true, hasSilkTassel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Terracotta', values: { finish: 'terracotta_clay', accentColor: '#FF9E2C', chamberFullness: 0.94, hasCradleStand: false, hasSilkTassel: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        makeLoftSurface, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeSkinnedTube,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['celestial_cobalt', 'terracotta_clay', 'jade_porcelain'], 'celestial_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chamberFullness = clamp(options.chamberFullness, 0.82, 1.20, 1.0);
    const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, chamberFullness, hasCradleStand, hasSilkTassel, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        celestial_cobalt: { ceramic: '#2F6FD6', brass: '#D4A24C', wood: '#7E4F2B', cloth: '#C93B4B', gem: '#00E5FF', ceramicRough: 0.34 },
        terracotta_clay: { ceramic: '#C26745', brass: '#C99646', wood: '#6E4726', cloth: '#3B6E52', gem: '#FF9E2C', ceramicRough: 0.54 },
        jade_porcelain: { ceramic: '#3B8C5A', brass: '#E0B458', wood: '#5A3A22', cloth: '#9E3240', gem: '#66F7D8', ceramicRough: 0.30 }
    };
    const pal = PALETTES[finish] || PALETTES.celestial_cobalt;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        halfLen: 0.205 * S,
        chamberY: 0.056 * S * chamberFullness,
        chamberZ: 0.088 * S * chamberFullness,
        standH: hasCradleStand ? 0.135 * S : 0.0,
        bodyCenterY: (hasCradleStand ? 0.148 : 0.058 * chamberFullness) * S,
        tiltX: hasCradleStand ? 0.34 : 0.0,
        tiltZ: hasCradleStand ? -0.06 : 0.0,
        mouthLen: 0.095 * S,
        mouthW: 0.044 * S,
        mouthH: 0.032 * S,
        rGem: 0.017 * S,
        plinthW: 0.285 * S,
        plinthD: 0.142 * S,
        plinthH: 0.026 * S,
        rFoot: 0.016 * S,
        footH: 0.016 * S
    });

    const matCeramic = makeMat('mat_ocarina_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: pal.ceramicRough, metalness: 0.06,
        clearcoat: 0.45, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_ocarina_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCavity = makeMat('mat_ocarina_cavity', 'secondary_trim', {
        color: '#1C222E', roughness: 0.90, metalness: 0.02
    });
    const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matCloth = makeMat('mat_ocarina_silk', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_harmonic_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_ocarina_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.43;
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF4D2';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.52, cy + r * 0.32);
        ctx.lineTo(cx - r * 0.52, cy + r * 0.32);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#244A8F';
        ctx.beginPath();
        ctx.moveTo(cx, cy + r * 0.30);
        ctx.lineTo(cx + r * 0.24, cy - r * 0.12);
        ctx.lineTo(cx - r * 0.24, cy - r * 0.12);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.04, r * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.35,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cradle_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#3A2412';
        ctx.lineWidth = 3;
        for (let i = 0; i < 3; i++) {
            const ly = h * (0.36 + i * 0.14);
            ctx.beginPath();
            ctx.moveTo(w * 0.14, ly);
            ctx.lineTo(w * 0.86, ly);
            ctx.stroke();
        }
        ctx.fillStyle = '#2A1A0D';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OCARINA', w * 0.5, h * 0.5, w * 0.72);
    }, { width: 256, height: 96, transparent: false, roughness: 0.30, metalness: 0.50 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.finish] || PALETTES.celestial_cobalt;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ocarina_ceramic) {
            matByName.mat_ocarina_ceramic.color.set(p.ceramic);
            setBasePbr(matByName.mat_ocarina_ceramic, { roughness: p.ceramicRough });
        }
        if (matByName.mat_ocarina_brass) matByName.mat_ocarina_brass.color.set(p.brass);
        if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
        if (matByName.mat_ocarina_silk) matByName.mat_ocarina_silk.color.set(p.cloth);
        if (matByName.mat_harmonic_gem) {
            matByName.mat_harmonic_gem.color.set(g);
            setDayEmissive(matByName.mat_harmonic_gem, g, 0.30);
            setNightEmissive(matByName.mat_harmonic_gem, g, 1.45);
        }
        if (matByName.mat_ocarina_crest) {
            setNightEmissive(matByName.mat_ocarina_crest, g, 0.65);
        }
    });

    const evalChamber = (uRaw) => {
        const u = Math.max(0, Math.min(1, uRaw));
        const x = -L.halfLen + u * (L.halfLen * 2);
        const z = Math.sin((u - 0.5) * Math.PI) * 0.022 * S - (1 - u) * (1 - u) * 0.016 * S;
        const y = Math.sin(u * Math.PI) * 0.008 * S;
        const env = Math.pow(Math.sin(Math.pow(u, 0.72) * Math.PI), 0.78);
        const bulge = 0.72 + 0.34 * Math.sin(u * Math.PI * 0.85);
        const rY = Math.max(0.002 * S, L.chamberY * env * bulge);
        const rZ = Math.max(0.002 * S, L.chamberZ * env * (0.68 + 0.42 * u));
        return { x, y, z, rY, rZ };
    };

    const bodyPivot = mountPivotAtLocal('ocarina_body_pivot', animGroup, [0, L.bodyCenterY, 0], {
        role: 'showcase_root',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-20, 20] },
        idleMotion: { bobAmpMeters: 0.012, bobHz: 0.65 }
    });
    const bodyOffset = makeOffsetGroup(bodyPivot, 'ocarina_pose_offset', { rot: [L.tiltX, 0, L.tiltZ] });

    const chamberProfile = [];
    const profPts = 20;
    for (let i = 0; i < profPts; i++) {
        const a = (i / profPts) * Math.PI * 2;
        let px = Math.cos(a);
        const py = Math.sin(a);
        if (px < -0.55) px = -0.55 + (px + 0.55) * 0.62;
        chamberProfile.push([px, py]);
    }

    const stationUs = [0.0, 0.05, 0.14, 0.28, 0.46, 0.64, 0.80, 0.92, 0.98, 1.0];
    const spinePts = [];
    const stations = [];
    for (const u of stationUs) {
        const s = evalChamber(u);
        spinePts.push([s.x, s.y, s.z]);
        stations.push({ t: u, profile: chamberProfile, scaleX: s.rY, scaleY: s.rZ });
    }
    const chamberGeo = makeLoftSurface(spinePts, stations, {
        tubularSeg: 26, radialSeg: profPts, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const chamberMesh = markNamedPart(makeMesh('ocarina_acoustic_chamber', chamberGeo, matCeramic));
    bodyOffset.add(chamberMesh);
    chamberGeo.dispose();

    const shoulderBandU = 0.72;
    const bandS = evalChamber(shoulderBandU);
    const bandPts = [];
    for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        let ny = Math.cos(a);
        const nz = Math.sin(a);
        if (ny < -0.55) ny = -0.55 + (ny + 0.55) * 0.62;
        bandPts.push([bandS.x, bandS.y + ny * (bandS.rY + 0.003 * S), bandS.z + nz * (bandS.rZ + 0.003 * S)]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(bandPts, 0.0055 * S, 24, 8, { profile: 'strap', closed: true }));
    bodyOffset.add(markNamedPart(makeMesh('ocarina_shoulder_band', bandGeo, matBrass)));
    bandGeo.dispose();

    const mpU = 0.66;
    const mpBase = evalChamber(mpU);
    const mpRoot = [mpBase.x + 0.008 * S, mpBase.y - 0.004 * S, mpBase.z + mpBase.rZ * 0.62];
    const mpTip = [mpBase.x + 0.022 * S, mpBase.y - 0.020 * S, mpBase.z + mpBase.rZ + L.mouthLen];
    const mpMid = [
        (mpRoot[0] + mpTip[0]) * 0.5,
        (mpRoot[1] + mpTip[1]) * 0.5,
        (mpRoot[2] + mpTip[2]) * 0.5
    ];
    const mpGeo = makeLoftSurface([mpRoot, mpMid, mpTip], [
        { t: 0.0, profile: 'rect', scaleX: L.mouthW * 0.68, scaleY: L.mouthH * 0.72 },
        { t: 0.55, profile: 'rect', scaleX: L.mouthW * 0.56, scaleY: L.mouthH * 0.58 },
        { t: 1.0, profile: 'rect', scaleX: L.mouthW * 0.44, scaleY: L.mouthH * 0.40 }
    ], { tubularSeg: 12, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
    bodyOffset.add(markNamedPart(makeMesh('ocarina_mouthpiece', mpGeo, matCeramic)));
    mpGeo.dispose();

    const windwaySlotGeo = makeRoundedBox(L.mouthW * 0.52, L.mouthH * 0.24, 0.012 * S, 0.002 * S, 1, 2.2);
    const windwaySlot = makeMesh('ocarina_windway_slot', windwaySlotGeo, matCavity);
    windwaySlot.position.set(mpTip[0], mpTip[1], mpTip[2] - 0.003 * S);
    bodyOffset.add(windwaySlot);
    windwaySlotGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mouthW * 1.24, L.mouthH * 1.26, 0.028 * S, 0.006 * S, 2, 2.4));
    const mpCollar = markNamedPart(makeMesh('ocarina_mouthpiece_collar', collarGeo, matBrass));
    mpCollar.position.set(mpMid[0], mpMid[1], mpMid[2] - 0.004 * S);
    mpCollar.rotation.set(0.16, 0.14, 0);
    bodyOffset.add(mpCollar);
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (const [ri, rx, ry] of [
        [1, L.mouthW * 0.56, L.mouthH * 0.52],
        [2, -L.mouthW * 0.56, L.mouthH * 0.52],
        [3, L.mouthW * 0.56, -L.mouthH * 0.52],
        [4, -L.mouthW * 0.56, -L.mouthH * 0.52]
    ]) {
        const riv = makeMesh(`ocarina_collar_rivet_${ri}`, rivetGeo, matBrass);
        riv.position.set(mpMid[0] + rx, mpMid[1] + ry, mpMid[2] - 0.004 * S);
        bodyOffset.add(riv);
    }
    rivetGeo.dispose();

    const makeToneHole = (name, u, zFrac, rHole, isBottom = false) => {
        const s = evalChamber(u);
        const clampedFrac = Math.max(-0.62, Math.min(0.62, zFrac));
        const localZ = s.z + clampedFrac * s.rZ;
        const surfFactor = Math.sqrt(Math.max(0.25, 1 - clampedFrac * clampedFrac));
        const surfY = isBottom
            ? s.y - s.rY * 0.80 * surfFactor
            : s.y + s.rY * 0.96 * surfFactor;

        const rOuter = rHole + 0.0045 * S;
        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rHole * 0.88, -0.009 * S], [rOuter, -0.009 * S],
            [rOuter, 0.0025 * S], [rHole * 0.96, 0.0038 * S],
            [rHole * 0.88, 0.002 * S], [rHole * 0.88, -0.009 * S]
        ], 12));
        const rim = makeMesh(`${name}_rim`, rimGeo, matBrass);
        rim.position.set(s.x, surfY, localZ);
        if (isBottom) rim.rotation.x = Math.PI;
        else rim.rotation.x = clampedFrac * 0.34;
        bodyOffset.add(rim);
        rimGeo.dispose();

        const cavGeo = makeLatheProfile([
            [0, -0.010 * S], [rHole * 0.92, -0.010 * S],
            [rHole * 0.92, 0.0012 * S], [0, 0.0012 * S]
        ], 10);
        const cav = makeMesh(`${name}_cavity`, cavGeo, matCavity);
        cav.position.copy(rim.position);
        cav.rotation.copy(rim.rotation);
        bodyOffset.add(cav);
        cavGeo.dispose();
    };

    const topHoles = [
        ['ocarina_hole_top_1', 0.22, -0.18, 0.0095 * S],
        ['ocarina_hole_top_2', 0.32, -0.26, 0.0110 * S],
        ['ocarina_hole_top_3', 0.43, -0.24, 0.0120 * S],
        ['ocarina_hole_top_4', 0.54, -0.14, 0.0115 * S],
        ['ocarina_hole_top_5', 0.28, 0.24, 0.0085 * S],
        ['ocarina_hole_top_6', 0.39, 0.28, 0.0105 * S],
        ['ocarina_hole_top_7', 0.50, 0.26, 0.0115 * S],
        ['ocarina_hole_top_8', 0.60, 0.22, 0.0100 * S],
        ['ocarina_subhole_1', 0.35, 0.02, 0.0058 * S],
        ['ocarina_subhole_2', 0.47, 0.04, 0.0062 * S]
    ];
    for (const [hName, hU, hZ, hR] of topHoles) {
        makeToneHole(hName, hU, hZ, hR, false);
    }
    makeToneHole('ocarina_thumb_hole_l', 0.62, -0.20, 0.0125 * S, true);
    makeToneHole('ocarina_thumb_hole_r', 0.36, -0.14, 0.0115 * S, true);

    const labS = evalChamber(0.66);
    const labFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.3));
    const labFrame = markNamedPart(makeMesh('ocarina_labium_frame', labFrameGeo, matBrass));
    labFrame.position.set(labS.x, labS.y - labS.rY * 0.78, labS.z + labS.rZ * 0.32);
    bodyOffset.add(labFrame);
    labFrameGeo.dispose();

    const labSlotGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    const labSlot = makeMesh('ocarina_labium_aperture', labSlotGeo, matCavity);
    labSlot.position.set(labS.x, labS.y - labS.rY * 0.78 - 0.004 * S, labS.z + labS.rZ * 0.32);
    bodyOffset.add(labSlot);
    labSlotGeo.dispose();

    const gemS = evalChamber(0.83);
    const corePivot = mountPivotAtLocal('core_pivot', bodyOffset, [gemS.x, gemS.y + gemS.rY * 0.90, gemS.z - 0.004 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    });
    const gemBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.85, -0.010 * S], [L.rGem * 1.32, -0.010 * S],
        [L.rGem * 1.24, 0.006 * S], [L.rGem * 0.90, 0.007 * S], [L.rGem * 0.85, -0.010 * S]
    ], 8));
    corePivot.add(markNamedPart(makeMesh('ocarina_gem_bezel', gemBezelGeo, matBrass)));
    gemBezelGeo.dispose();

    const gemRawGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRawGeo.scale(1.0, 0.62, 1.0);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    const gemMesh = markNamedPart(makeMesh('ocarina_harmonic_gem', gemGeo, matGem, false));
    gemMesh.position.set(0, 0.004 * S, 0);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const prongGeo = new THREE.SphereGeometry(0.0038 * S, 6, 5);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const prong = makeMesh(`ocarina_gem_prong_${i + 1}`, prongGeo, matBrass);
        prong.position.set(Math.cos(a) * L.rGem * 1.12, 0.005 * S, Math.sin(a) * L.rGem * 1.12);
        corePivot.add(prong);
    }
    prongGeo.dispose();

    mountSurfaceDecal('ocarina_crest_decal', chamberMesh, matCrestDecal, [0.048 * S, 0.048 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0.068 * S, 0.006 * S], parent: bodyOffset
    });

    const tailS = evalChamber(0.05);
    const eyeletGeo = bakeConvexEdgeHighlight(makeTaperedTube([
        [tailS.x + 0.008 * S, tailS.y, tailS.z],
        [tailS.x - 0.014 * S, tailS.y + 0.008 * S, tailS.z],
        [tailS.x - 0.022 * S, tailS.y, tailS.z],
        [tailS.x - 0.014 * S, tailS.y - 0.008 * S, tailS.z],
        [tailS.x + 0.008 * S, tailS.y, tailS.z]
    ], 0.0042 * S, 12, 6, { profile: 'round' }));
    bodyOffset.add(markNamedPart(makeMesh('ocarina_tail_eyelet', eyeletGeo, matBrass)));
    eyeletGeo.dispose();

    if (hasSilkTassel) {
        const tasselPivot = mountPivotAtLocal('tassel_pivot', bodyOffset, [tailS.x - 0.020 * S, tailS.y, tailS.z], {
            role: 'tassel_root',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 35], z: [-35, 35] }
        });
        const dropY = hasCradleStand ? -0.095 * S : -0.022 * S;
        const sweepX = hasCradleStand ? -0.032 * S : -0.088 * S;
        const cordGeo = makeTaperedTube([
            [0.004 * S, 0, 0],
            [sweepX * 0.45, dropY * 0.45, 0.008 * S],
            [sweepX * 0.80, dropY * 0.85, 0.004 * S]
        ], 0.0048 * S, 10, 6);
        tasselPivot.add(makeMesh('ocarina_lanyard_cord', cordGeo, matCloth));
        cordGeo.dispose();

        const beadPos = [sweepX * 0.80, dropY * 0.85, 0.004 * S];
        const beadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const bead = makeMesh('ocarina_lanyard_bead', beadGeo, matWood);
        bead.position.set(beadPos[0], beadPos[1], beadPos[2]);
        tasselPivot.add(bead);
        beadGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.006 * S], [0.008 * S, 0.005 * S], [0.012 * S, -0.008 * S], [0.009 * S, -0.010 * S], [0, -0.006 * S]
        ], 10));
        const cap = makeMesh('ocarina_tassel_bell', capGeo, matBrass);
        cap.position.set(beadPos[0], beadPos[1] - 0.010 * S, beadPos[2]);
        if (!hasCradleStand) cap.rotation.z = -1.22;
        tasselPivot.add(cap);
        capGeo.dispose();

        const tasselPts = hasCradleStand
            ? [
                [beadPos[0], beadPos[1] - 0.014 * S, beadPos[2]],
                [beadPos[0] - 0.006 * S, beadPos[1] - 0.038 * S, beadPos[2] + 0.003 * S],
                [beadPos[0] - 0.012 * S, beadPos[1] - 0.064 * S, beadPos[2] + 0.006 * S],
                [beadPos[0] - 0.015 * S, beadPos[1] - 0.088 * S, beadPos[2] + 0.008 * S]
            ]
            : [
                [beadPos[0] - 0.008 * S, beadPos[1] - 0.006 * S, beadPos[2]],
                [beadPos[0] - 0.032 * S, beadPos[1] - 0.012 * S, beadPos[2] + 0.005 * S],
                [beadPos[0] - 0.058 * S, beadPos[1] - 0.014 * S, beadPos[2] + 0.008 * S],
                [beadPos[0] - 0.082 * S, beadPos[1] - 0.014 * S, beadPos[2] + 0.010 * S]
            ];
        const tasselRig = makeSkinnedTube('ocarina_silk_tassel', tasselPts, [0.009 * S, 0.013 * S, 0.015 * S, 0.006 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, ignoreGroundAlign: true, tubularSeg: 12, radialSeg: 8
        });
        for (const b of tasselRig.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'y', 'z'], limitsDeg: { x: [-28, 28], y: [-20, 20], z: [-28, 28] }
            });
        }
    }

    let standGroup = null;
    if (hasCradleStand) {
        standGroup = makeGroup('ocarina_cradle_stand');
        animGroup.add(standGroup);

        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.45],
            [L.rFoot * 0.72, L.footH], [0, L.footH]
        ], 10));
        const fOffX = L.plinthW * 0.40;
        const fOffZ = L.plinthD * 0.36;
        for (const [fi, fx, fz] of [
            [1, -fOffX, -fOffZ], [2, fOffX, -fOffZ], [3, -fOffX, fOffZ], [4, fOffX, fOffZ]
        ]) {
            const foot = makeMesh(`cradle_brass_foot_${fi}`, footGeo, matBrass);
            foot.position.set(fx, 0, fz);
            standGroup.add(foot);
        }
        footGeo.dispose();

        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.007 * S, 2, 2.4));
        const plinthMesh = markNamedPart(makeMesh('cradle_base_plinth', plinthGeo, matWood));
        plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.003 * S, 0);
        standGroup.add(plinthMesh);
        plinthGeo.dispose();

        const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, 0.008 * S, L.plinthD * 0.94, 0.003 * S, 1, 2.3));
        const trimStrip = makeMesh('cradle_plinth_trim', trimStripGeo, matBrass);
        trimStrip.position.set(0, L.footH + L.plinthH - 0.003 * S, 0);
        standGroup.add(trimStrip);
        trimStripGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.2));
        const plaqueMesh = markNamedPart(makeMesh('cradle_front_plaque', plaqueGeo, matBrass));
        plaqueMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.003 * S, L.plinthD * 0.5 + 0.002 * S);
        standGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('cradle_plaque_decal', plaqueMesh, matPlaqueDecal, [0.072 * S, 0.018 * S], {
            face: '+z', surfaceOffset: 0.003, parent: standGroup
        });

        const forkBaseY = L.footH + L.plinthH - 0.005 * S;
        const forkH = L.bodyCenterY - forkBaseY - L.chamberY * 0.30;
        const forkPts = [
            [-0.048 * S, 0], [0.048 * S, 0],
            [0.056 * S, forkH + 0.036 * S], [0.038 * S, forkH + 0.038 * S],
            [0.024 * S, forkH + 0.006 * S], [0, forkH - 0.002 * S],
            [-0.024 * S, forkH + 0.006 * S], [-0.038 * S, forkH + 0.038 * S],
            [-0.056 * S, forkH + 0.036 * S]
        ];
        const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.020 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }));
        const padGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.068 * S, 0.004 * S, 1, 2.4);

        for (const [sideTag, fx] of [['l', 0.078 * S], ['r', -0.078 * S]]) {
            const fork = markNamedPart(makeMesh(`cradle_fork_${sideTag}`, forkGeo, matWood));
            fork.position.set(fx, forkBaseY, 0);
            standGroup.add(fork);

            const pad = makeMesh(`cradle_velvet_pad_${sideTag}`, padGeo, matCloth);
            pad.position.set(fx, forkBaseY + forkH + 0.006 * S, 0);
            pad.rotation.x = L.tiltX * 0.65;
            standGroup.add(pad);
        }
        forkGeo.dispose();
        padGeo.dispose();

        const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.3));
        const crossbar = makeMesh('cradle_crossbar', barGeo, matWood);
        crossbar.position.set(0, forkBaseY + forkH * 0.42, 0);
        standGroup.add(crossbar);
        barGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('melody_fx', corePivot, [0, 0.018 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(bodyPivot, { name: 'col_ocarina_body', type: 'capsule', axis: 'x', parentNode: bodyPivot, layer: 'pickup' });
    if (standGroup) {
        addAutoCollider(standGroup, { name: 'col_cradle_stand', type: 'box', parentNode: standGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}