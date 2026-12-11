// Asset: kazoo | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Classic submarine acoustic kazoo on a studio display cradle with knurled resonator turret, membrane decal, and optional jazz horn.

export const meta = {
    id: 'kazoo',
    name: 'Classic Submarine Kazoo',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'acoustic_resonator'],
    sceneTags: ['kazoo', 'instrument', 'music', 'retro', 'brass', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vintage_brass', options: ['vintage_brass', 'carnival_crimson', 'studio_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.98, min: 0.82, max: 1.18, step: 0.06 },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        hasBellHorn: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vintage Brass Kazoo', values: { colorway: 'vintage_brass', accentColor: '', bodyLength: 0.98, hasDisplayStand: true, hasBellHorn: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Cobalt Kazoo', values: { colorway: 'studio_cobalt', accentColor: '', bodyLength: 0.82, hasDisplayStand: false, hasBellHorn: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jazz Horn Kazoo', values: { colorway: 'vintage_brass', accentColor: '', bodyLength: 1.18, hasDisplayStand: true, hasBellHorn: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Stage Resonator', values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', bodyLength: 1.04, hasDisplayStand: true, hasBellHorn: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Horn Solo', values: { colorway: 'carnival_crimson', accentColor: '#FF9E2C', bodyLength: 0.92, hasDisplayStand: false, hasBellHorn: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_ui_trophy', 'retro_metronome', 'pocket_harmonica', 'brass_tuning_fork'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vintage_brass', 'carnival_crimson', 'studio_cobalt'], 'vintage_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.82, 1.18, 0.98);
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const hasBellHorn = options.hasBellHorn !== undefined ? Boolean(options.hasBellHorn) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasDisplayStand, hasBellHorn, nightMode, scale: S });

    const PALETTES = {
        vintage_brass: { body: '#D4A24C', hardware: '#E8C574', wood: '#7A4F2B', plinth: '#262A32', membrane: '#FFF6E5', glow: '#FF9E2C' },
        carnival_crimson: { body: '#C93B4B', hardware: '#D8B15E', wood: '#6E4726', plinth: '#28242A', membrane: '#FFF6E5', glow: '#FF9E2C' },
        studio_cobalt: { body: '#2F6FD6', hardware: '#C4D0DC', wood: '#4E5664', plinth: '#1E242E', membrane: '#EEF5FB', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.vintage_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const bodyL = bodyLength * S;
    const plinthH = 0.115 * S;
    const bodyY = hasDisplayStand ? plinthH + 0.215 * S : 0.135 * S;
    const L = strictLayout({
        S,
        bodyL,
        halfL: bodyL * 0.5,
        bodyY,
        plinthW: Math.max(0.76 * S, bodyL * 0.82),
        plinthH,
        plinthD: 0.42 * S,
        tTurret: 0.42,
        xTurret: -bodyL * 0.5 + bodyL * 0.42,
        turretH: 0.112 * S,
        rTurret: 0.094 * S,
        rCap: 0.108 * S,
        rMembrane: 0.078 * S,
        hornLen: 0.23 * S,
        smoothness: roleProfile.smoothness
    });

    const matBody = makeMat('mat_kazoo_body', 'primary_surface', {
        color: pal.body, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
    });
    const matHardware = makeMat('mat_kazoo_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matWood = makeMat('mat_kazoo_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matPlinth = makeMat('mat_kazoo_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matCavity = makeMat('mat_kazoo_cavity', 'secondary_trim', {
        color: '#181C22', roughness: 0.92, metalness: 0.02
    });
    const matMembrane = makeMat('mat_kazoo_membrane', 'cloth_accent', {
        color: pal.membrane, roughness: 0.58, metalness: 0.02
    });
    const matGlow = makeMat('mat_kazoo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vintage_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kazoo_body) matByName.mat_kazoo_body.color.set(p.body);
        if (matByName.mat_kazoo_hardware) matByName.mat_kazoo_hardware.color.set(p.hardware);
        if (matByName.mat_kazoo_wood) matByName.mat_kazoo_wood.color.set(p.wood);
        if (matByName.mat_kazoo_plinth) matByName.mat_kazoo_plinth.color.set(p.plinth);
        if (matByName.mat_kazoo_membrane) matByName.mat_kazoo_membrane.color.set(p.membrane);
        if (matByName.mat_kazoo_glow) {
            matByName.mat_kazoo_glow.color.set(g);
            setDayEmissive(matByName.mat_kazoo_glow, g, 0.25);
            setNightEmissive(matByName.mat_kazoo_glow, g, 1.50);
        }
        if (matByName.mat_kazoo_plaque_decal) {
            setDayEmissive(matByName.mat_kazoo_plaque_decal, g, 0.20);
            setNightEmissive(matByName.mat_kazoo_plaque_decal, g, 1.15);
        }
        if (matByName.mat_kazoo_membrane_decal) {
            setDayEmissive(matByName.mat_kazoo_membrane_decal, g, 0.15);
            setNightEmissive(matByName.mat_kazoo_membrane_decal, g, 1.05);
        }
    });

    const hullStops = [
        { t: 0.00, ry: 0.046 * S, rz: 0.126 * S },
        { t: 0.12, ry: 0.068 * S, rz: 0.130 * S },
        { t: 0.28, ry: 0.098 * S, rz: 0.134 * S },
        { t: 0.44, ry: 0.106 * S, rz: 0.136 * S },
        { t: 0.62, ry: 0.092 * S, rz: 0.116 * S },
        { t: 0.80, ry: 0.058 * S, rz: 0.068 * S },
        { t: 0.93, ry: 0.044 * S, rz: 0.050 * S },
        { t: 1.00, ry: 0.052 * S, rz: 0.058 * S }
    ];

    const evalHull = (tRaw) => {
        const t = clamp(tRaw, 0, 1, 0.5);
        let a = hullStops[0];
        let b = hullStops[hullStops.length - 1];
        for (let i = 0; i < hullStops.length - 1; i++) {
            if (t >= hullStops[i].t && t <= hullStops[i + 1].t) {
                a = hullStops[i];
                b = hullStops[i + 1];
                break;
            }
        }
        const span = Math.max(1e-5, b.t - a.t);
        const u = (t - a.t) / span;
        const s = u * u * (3 - 2 * u);
        return {
            x: -L.halfL + t * L.bodyL,
            ry: a.ry + (b.ry - a.ry) * s,
            rz: a.rz + (b.rz - a.rz) * s
        };
    };

    const hullPath = [];
    const hullStations = [];
    const pathSamples = 14;
    for (let i = 0; i <= pathSamples; i++) {
        const t = i / pathSamples;
        const h = evalHull(t);
        hullPath.push([h.x, L.bodyY, 0]);
        hullStations.push({ t, profile: 'circle', scaleX: h.ry, scaleY: h.rz });
    }
    const hullGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(28, 16),
        radialSeg: lodSeg(20, 12),
        normalHint: [0, 1, 0],
        binormalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    const hullMesh = markNamedPart(makeMesh('kazoo_hull', hullGeo, matBody));
    animGroup.add(hullMesh);

    const hMouth = evalHull(0.0);
    const mouthRingPts = [];
    const ringSegs = lodSeg(22, 14);
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        mouthRingPts.push([-L.halfL - 0.004 * S, L.bodyY + Math.sin(a) * hMouth.ry, Math.cos(a) * hMouth.rz]);
    }
    const mouthLip = markNamedPart(makeMesh('kazoo_mouth_lip', makeTaperedTube(mouthRingPts, 0.014 * S, ringSegs, 8, { closed: true }), matHardware));
    const mouthBoreGeo = new THREE.CylinderGeometry(1, 1, 0.012 * S, 16);
    mouthBoreGeo.scale(hMouth.ry * 0.78, 1, hMouth.rz * 0.82);
    const mouthBore = makeMesh('kazoo_mouth_bore', mouthBoreGeo, matCavity, false);
    mouthBore.rotation.z = Math.PI * 0.5;
    mouthBore.position.set(-L.halfL - 0.003 * S, L.bodyY, 0);
    animGroup.add(mouthLip, mouthBore);

    const hTail = evalHull(1.0);
    const tailBellGeo = makeLatheProfile([
        [0, 0],
        [hTail.rz * 0.92, 0],
        [hTail.rz * 1.04, 0.022 * S],
        [hTail.rz * 1.18, 0.042 * S],
        [hTail.rz * 1.06, 0.052 * S],
        [hTail.rz * 0.78, 0.048 * S],
        [0, 0.042 * S]
    ], lodSeg(18, 12));
    const tailBell = markNamedPart(makeMesh('kazoo_tail_bell', tailBellGeo, matHardware));
    tailBell.rotation.z = -Math.PI * 0.5;
    tailBell.position.set(L.halfL - 0.012 * S, L.bodyY, 0);
    const tailBore = makeMesh('kazoo_tail_bore', new THREE.CylinderGeometry(hTail.rz * 0.76, hTail.rz * 0.76, 0.010 * S, 14), matCavity, false);
    tailBore.rotation.z = -Math.PI * 0.5;
    tailBore.position.set(L.halfL + 0.036 * S, L.bodyY, 0);
    const tailGlowRingGeo = new THREE.TorusGeometry(hTail.rz * 0.96, 0.005 * S, 8, 20);
    const tailGlowRing = makeMesh('kazoo_tail_glow_ring', tailGlowRingGeo, matGlow, false);
    tailGlowRing.rotation.y = Math.PI * 0.5;
    tailGlowRing.position.set(L.halfL + 0.016 * S, L.bodyY, 0);
    animGroup.add(tailBell, tailBore, tailGlowRing);
    tailBellGeo.dispose();
    tailGlowRingGeo.dispose();

    if (hasBellHorn) {
        const hornGeo = makeLatheProfile([
            [0, 0],
            [hTail.rz * 1.12, 0],
            [hTail.rz * 1.18, 0.035 * S],
            [hTail.rz * 1.04, 0.050 * S],
            [hTail.rz * 1.32, 0.130 * S],
            [hTail.rz * 2.18, L.hornLen - 0.018 * S],
            [hTail.rz * 2.38, L.hornLen],
            [hTail.rz * 2.10, L.hornLen + 0.008 * S],
            [hTail.rz * 1.72, L.hornLen - 0.035 * S],
            [0, L.hornLen - 0.045 * S]
        ], lodSeg(22, 14));
        const hornMesh = markNamedPart(makeMesh('kazoo_jazz_horn', hornGeo, matBody));
        hornMesh.rotation.z = -Math.PI * 0.5;
        hornMesh.position.set(L.halfL + 0.018 * S, L.bodyY, 0);
        const hornRimGeo = new THREE.TorusGeometry(hTail.rz * 2.24, 0.010 * S, 8, 24);
        const hornRim = makeMesh('kazoo_jazz_horn_rim', hornRimGeo, matHardware);
        hornRim.rotation.y = Math.PI * 0.5;
        hornRim.position.set(L.halfL + 0.018 * S + L.hornLen, L.bodyY, 0);
        const hornThroat = makeMesh('kazoo_jazz_horn_throat', new THREE.CylinderGeometry(hTail.rz * 1.68, hTail.rz * 1.68, 0.012 * S, 18), matCavity, false);
        hornThroat.rotation.z = -Math.PI * 0.5;
        hornThroat.position.set(L.halfL + 0.018 * S + L.hornLen - 0.030 * S, L.bodyY, 0);
        animGroup.add(hornMesh, hornRim, hornThroat);
        hornGeo.dispose();
        hornRimGeo.dispose();
    }

    const hTurret = evalHull(L.tTurret);
    const turretBaseY = L.bodyY + hTurret.ry - 0.028 * S;
    const turretTopY = turretBaseY + L.turretH;
    const chimneyGeo = makeLatheProfile([
        [0, 0],
        [L.rTurret * 1.18, 0],
        [L.rTurret * 1.12, 0.024 * S],
        [L.rTurret * 0.96, 0.048 * S],
        [L.rTurret * 0.96, L.turretH - 0.022 * S],
        [L.rTurret * 1.04, L.turretH - 0.010 * S],
        [0, L.turretH - 0.010 * S]
    ], lodSeg(22, 14));
    const turretChimney = markNamedPart(makeMesh('kazoo_turret_chimney', chimneyGeo, matBody));
    turretChimney.position.set(L.xTurret, turretBaseY, 0);
    animGroup.add(turretChimney);
    chimneyGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rCap * 0.96, 0],
        [L.rCap, 0.008 * S],
        [L.rCap, 0.036 * S],
        [L.rCap * 0.94, 0.046 * S],
        [L.rMembrane * 1.04, 0.046 * S],
        [L.rMembrane * 1.02, 0.024 * S],
        [0, 0.024 * S]
    ], lodSeg(24, 16));
    const turretCap = markNamedPart(makeMesh('kazoo_turret_cap', capGeo, matHardware));
    turretCap.position.set(L.xTurret, turretTopY - 0.028 * S, 0);
    animGroup.add(turretCap);
    capGeo.dispose();

    const knurlGeo = makeRoundedBox(0.012 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const knurlCount = 10;
    for (let i = 0; i < knurlCount; i++) {
        const ang = (i / knurlCount) * Math.PI * 2;
        const knurl = makeMesh(`kazoo_turret_knurl_${i}`, knurlGeo, matHardware);
        knurl.position.set(
            L.xTurret + Math.cos(ang) * (L.rCap + 0.001 * S),
            turretTopY - 0.006 * S,
            Math.sin(ang) * (L.rCap + 0.001 * S)
        );
        knurl.rotation.y = -ang;
        animGroup.add(knurl);
    }
    knurlGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.xTurret, turretTopY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.003 * S, bobHz: 1.4 }
    }));
    const membraneDisc = markNamedPart(makeMesh('kazoo_membrane_disc', new THREE.CylinderGeometry(L.rMembrane, L.rMembrane, 0.008 * S, lodSeg(20, 14)), matMembrane));
    corePivot.add(membraneDisc);

    const matMembraneDecal = makeCanvasDecal('mat_kazoo_membrane_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C9963B';
        ctx2d.lineWidth = 8;
        for (const rFrac of [0.42, 0.30, 0.18]) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, w * rFrac, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2A2F38';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KAZOO', cx, cy, w * 0.56);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });
    const memDecalD = L.rMembrane * 1.80;
    mountSurfaceDecal('kazoo_membrane_decal', membraneDisc, matMembraneDecal, [memDecalD, memDecalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035 * S, parent: corePivot
    });

    const memGlowRingGeo = new THREE.TorusGeometry(L.rMembrane * 0.94, 0.0055 * S, 8, 22);
    const memGlowRing = makeMesh('kazoo_membrane_glow_ring', memGlowRingGeo, matGlow, false);
    memGlowRing.rotation.x = Math.PI * 0.5;
    memGlowRing.position.set(0, 0.006 * S, 0);
    corePivot.add(memGlowRing);
    memGlowRingGeo.dispose();

    const grilleY = turretTopY + 0.015 * S;
    makeStrutBetween('kazoo_grille_bar_x', [L.xTurret - L.rMembrane * 1.06, grilleY, 0], [L.xTurret + L.rMembrane * 1.06, grilleY, 0], 0.0045 * S, matHardware, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween('kazoo_grille_bar_z', [L.xTurret, grilleY, -L.rMembrane * 1.06], [L.xTurret, grilleY, L.rMembrane * 1.06], 0.0045 * S, matHardware, { parent: animGroup, embed: 0.006 * S });

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'front' : 'back';
        const seamPts = [];
        for (let i = 0; i <= 12; i++) {
            const t = 0.04 + (i / 12) * 0.90;
            const h = evalHull(t);
            seamPts.push([h.x, L.bodyY, sgn * (h.rz - 0.001 * S)]);
        }
        const seamMesh = makeMesh(`kazoo_seam_${sideTag}`, makeTaperedTube(seamPts, 0.009 * S, 20, 6), matHardware);
        animGroup.add(seamMesh);

        const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (const [idx, tRiv] of [0.18, 0.44, 0.72].entries()) {
            const hr = evalHull(tRiv);
            const riv = makeMesh(`kazoo_rivet_${sideTag}_${idx}`, rivetGeo, matHardware);
            riv.position.set(hr.x, L.bodyY, sgn * (hr.rz + 0.005 * S));
            animGroup.add(riv);
        }
        rivetGeo.dispose();
    }

    for (const [tag, tCol] of [['front', 0.22], ['rear', 0.66]]) {
        const hc = evalHull(tCol);
        const colPts = [];
        const cSegs = 20;
        for (let i = 0; i < cSegs; i++) {
            const a = (i / cSegs) * Math.PI * 2;
            colPts.push([hc.x, L.bodyY + Math.sin(a) * (hc.ry + 0.003 * S), Math.cos(a) * (hc.rz + 0.003 * S)]);
        }
        const collar = makeMesh(`kazoo_collar_${tag}`, makeTaperedTube(colPts, 0.009 * S, cSegs, 6, { closed: true }), matHardware);
        animGroup.add(collar);
    }

    const hEye = evalHull(0.84);
    const eyeRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 16);
    const lanyardEyelet = makeMesh('kazoo_lanyard_eyelet', eyeRingGeo, matHardware);
    lanyardEyelet.position.set(hEye.x, L.bodyY + hEye.ry + 0.010 * S, 0);
    animGroup.add(lanyardEyelet);
    eyeRingGeo.dispose();

    if (hasDisplayStand) {
        const plinth = markNamedPart(makeMesh('kazoo_showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, L.smoothness), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const deckInlay = makeMesh('kazoo_plinth_deck', makeRoundedBox(L.plinthW * 0.90, 0.016 * S, L.plinthD * 0.84, 0.008 * S, 2, L.smoothness), matWood);
        deckInlay.position.set(0, L.plinthH + 0.004 * S, 0);
        animGroup.add(deckInlay);

        const footGeo = makeRoundedBox(0.088 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, L.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`kazoo_plinth_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.40), 0.011 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh('kazoo_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.074 * S, 0.032 * S, 0.009 * S, 2, L.smoothness)), matHardware));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_kazoo_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 7;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('CLASSIC KAZOO', w * 0.5, h * 0.42, w - 64);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('ACOUSTIC RESONATOR', w * 0.5, h * 0.74, w - 80);
        }, {
            width: 512, height: 144,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('kazoo_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const rearPlate = makeMesh('kazoo_plinth_rear_plate', makeRecessedPanel(L.plinthW * 0.46, L.plinthH * 0.56, 0.024 * S, 0.016 * S, 0.012 * S, 0.005 * S), matHardware);
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.004 * S);
        animGroup.add(rearPlate);

        for (const [tag, tCradle] of [['l', 0.26], ['r', 0.70]]) {
            const hc = evalHull(tCradle);
            const ySeat = L.bodyY - hc.ry;
            const postBaseY = L.plinthH - 0.010 * S;
            const postH = Math.max(0.06 * S, ySeat - postBaseY + 0.012 * S);
            const post = makeMesh(`kazoo_cradle_post_${tag}`, makeRoundedBox(0.044 * S, postH, 0.056 * S, 0.010 * S, 2, L.smoothness), matWood);
            post.position.set(hc.x, postBaseY + postH * 0.5, 0);
            const yokePts = [];
            for (let i = 0; i <= 10; i++) {
                const ang = -Math.PI * 0.88 + (i / 10) * Math.PI * 0.76;
                yokePts.push([hc.x, L.bodyY + Math.sin(ang) * (hc.ry + 0.008 * S), Math.cos(ang) * (hc.rz + 0.010 * S)]);
            }
            const yoke = makeMesh(`kazoo_cradle_yoke_${tag}`, makeTaperedTube(yokePts, 0.015 * S, 16, 8, { profile: 'strap', widthHint: [1, 0, 0] }), matHardware);
            animGroup.add(post, yoke);
        }
    } else {
        for (const [tag, tPad] of [['l', 0.30], ['r', 0.64]]) {
            const hp = evalHull(tPad);
            const pad = makeMesh(`kazoo_belly_pad_${tag}`, makeRoundedBox(0.082 * S, 0.024 * S, hp.rz * 1.10, 0.008 * S, 2, L.smoothness), matPlinth);
            pad.position.set(hp.x, L.bodyY - hp.ry + 0.002 * S, 0);
            animGroup.add(pad);
        }
    }

    addSocket('label_anchor', animGroup, [L.xTurret, turretTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', animGroup, [0, L.bodyY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_kazoo_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}