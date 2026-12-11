// Asset: tactical_night_scope | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi tactical night-vision scope with hinged flip-up lens caps,
// elevation/windage turrets, glowing phosphor optics, and optional IR illuminator pod.

export const meta = {
    id: 'tactical_night_scope',
    name: 'Tactical Night Scope',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tactical_optic', 'night_vision'],
    sceneTags: ['scope', 'night_vision', 'tactical', 'optic', 'loot', 'pickup', 'scifi_trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_od', options: ['stealth_od', 'desert_tan', 'arctic_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scopeLength: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.54, step: 0.02 },
        hasIrIlluminator: { type: 'boolean', group: 'structure', default: true },
        capOpen: { type: 'number', group: 'state', default: 0.65, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stealth NVG Hero', values: { colorway: 'stealth_od', accentColor: '', scopeLength: 0.44, hasIrIlluminator: true, capOpen: 0.65, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sealed Recon', values: { colorway: 'stealth_od', accentColor: '', scopeLength: 0.34, hasIrIlluminator: false, capOpen: 0.0, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Long-Range Desert Optic', values: { colorway: 'desert_tan', accentColor: '#00E5FF', scopeLength: 0.54, hasIrIlluminator: true, capOpen: 0.85, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Active Phosphor Night', values: { colorway: 'stealth_od', accentColor: '#2BFF88', scopeLength: 0.46, hasIrIlluminator: true, capOpen: 0.90, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Arctic Stripped Spotter', values: { colorway: 'arctic_ops', accentColor: '#FF9E2C', scopeLength: 0.40, hasIrIlluminator: false, capOpen: 0.50, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_rangefinder_binoculars', 'military_ammo_crate', 'silenced_recon_carbine', 'night_ops_helmet_nvg'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_od', 'desert_tan', 'arctic_ops'], 'stealth_od');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scopeLength = clamp(options.scopeLength, 0.34, 0.54, 0.44);
    const hasIrIlluminator = options.hasIrIlluminator !== undefined ? Boolean(options.hasIrIlluminator) : true;
    const capOpen = clamp(options.capOpen, 0.0, 1.0, 0.65);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, scopeLength, hasIrIlluminator, capOpen, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        stealth_od: { body: '#465245', trim: '#2B3138', metal: '#6F7B88', brass: '#C99A48', glow: '#2BFF88' },
        desert_tan: { body: '#B59872', trim: '#3B3630', metal: '#7D8690', brass: '#D4A24C', glow: '#00E5FF' },
        arctic_ops: { body: '#CCD6E0', trim: '#37404C', metal: '#8895A5', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_od;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = scopeLength * S;
    const L = strictLayout({
        S,
        totalLen,
        axisY: 0.116 * S,
        rTube: 0.036 * S,
        rObj: 0.064 * S,
        rOcu: 0.048 * S,
        zRear: -totalLen * 0.48,
        zFront: totalLen * 0.52,
        zOcuStart: -totalLen * 0.24,
        zBellStart: totalLen * 0.08,
        zBellMid: totalLen * 0.24,
        saddleZ: -totalLen * 0.03,
        saddleW: 0.084 * S,
        saddleH: 0.082 * S,
        saddleD: totalLen * 0.23,
        zRearRing: -totalLen * 0.155,
        zFrontRing: totalLen * 0.115,
        railW: 0.070 * S,
        railH: 0.032 * S,
        railD: totalLen * 0.42,
        railY: 0.016 * S,
        turretR: 0.024 * S,
        turretH: 0.036 * S,
        irPodR: 0.020 * S,
        irPodLen: 0.118 * S,
        hasIrIlluminator
    });

    const matBody = makeMat('mat_scope_body', 'primary_surface', {
        color: pal.body, roughness: 0.50, metalness: 0.16, hdrMetalness: 0.36,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_scope_rubber', 'secondary_trim', {
        color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_scope_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_scope_glass', 'glass_clear', {
        color: '#A8F5D8', roughness: 0.08, metalness: 0.16,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matNvgCore = makeMat('mat_scope_nvg_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matReticleDecal = makeCanvasDecal('mat_scope_reticle_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#0B3A26');
        grad.addColorStop(0.72, '#062016');
        grad.addColorStop(1, '#020B08');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = '#6BFFB0';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.80, cy); ctx.lineTo(cx - r * 0.14, cy);
        ctx.moveTo(cx + r * 0.14, cy); ctx.lineTo(cx + r * 0.80, cy);
        ctx.moveTo(cx, cy - r * 0.80); ctx.lineTo(cx, cy - r * 0.14);
        ctx.moveTo(cx, cy + r * 0.14); ctx.lineTo(cx, cy + r * 0.80);
        ctx.stroke();

        for (let i = 1; i <= 4; i++) {
            const off = i * r * 0.14;
            ctx.beginPath();
            ctx.arc(cx + off, cy, 4, 0, Math.PI * 2);
            ctx.arc(cx - off, cy, 4, 0, Math.PI * 2);
            ctx.arc(cx, cy + off, 4, 0, Math.PI * 2);
            ctx.fillStyle = '#B8FFD9';
            ctx.fill();
        }
        ctx.strokeStyle = '#B8FFD9';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.08, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 512, clipCircle: true, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.34,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_scope_dial_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#252B32';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#E8EEF5';
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const len = i % 3 === 0 ? 18 : 10;
            ctx.lineWidth = i % 3 === 0 ? 4 : 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.84 - len), cy + Math.sin(a) * (r * 0.84 - len));
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('UP', cx, cy - 22, w * 0.45);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('0.25 MOA', cx, cy + 20, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.14 });

    const matSerialDecal = makeCanvasDecal('mat_scope_serial_decal', (ctx, w, h) => {
        ctx.fillStyle = '#20262C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C99A48';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E6EEF5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NVG-X4', 36, h * 0.38, w * 0.60);
        ctx.fillStyle = '#2BFF88';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('4x50 IR // GEN-4', 36, h * 0.72, w * 0.84);
    }, { width: 512, height: 256, roughness: 0.40, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_od;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
        if (matByName.mat_scope_rubber) matByName.mat_scope_rubber.color.set(p.trim);
        if (matByName.mat_scope_metal) matByName.mat_scope_metal.color.set(p.metal);
        if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
        if (matByName.mat_scope_nvg_core) {
            matByName.mat_scope_nvg_core.color.set(g);
            setDayEmissive(matByName.mat_scope_nvg_core, g, 0.28);
            setNightEmissive(matByName.mat_scope_nvg_core, g, 1.35);
        }
        if (matByName.mat_scope_reticle_decal) {
            setDayEmissive(matByName.mat_scope_reticle_decal, g, 0.34);
            setNightEmissive(matByName.mat_scope_reticle_decal, g, 1.45);
        }
    });

    const barrelProfile = [
        [0, L.zRear + 0.018 * S],
        [L.rOcu * 0.76, L.zRear + 0.018 * S],
        [L.rOcu * 0.82, L.zRear],
        [L.rOcu, L.zRear],
        [L.rOcu * 1.04, L.zRear + 0.036 * S],
        [L.rOcu * 0.96, L.zOcuStart - 0.018 * S],
        [L.rTube * 1.06, L.zOcuStart + 0.012 * S],
        [L.rTube, L.zOcuStart + 0.032 * S],
        [L.rTube, L.zBellStart],
        [L.rObj * 0.78, (L.zBellStart + L.zBellMid) * 0.5],
        [L.rObj * 0.98, L.zBellMid],
        [L.rObj, L.zFront - 0.022 * S],
        [L.rObj * 1.03, L.zFront - 0.012 * S],
        [L.rObj * 0.98, L.zFront],
        [L.rObj * 0.86, L.zFront],
        [L.rObj * 0.82, L.zFront - 0.030 * S],
        [0, L.zFront - 0.030 * S]
    ];
    const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile(barrelProfile, 20), 0.12);
    const barrelMesh = markNamedPart(makeMesh('scope_main_barrel', barrelGeo, matBody));
    barrelMesh.rotation.x = Math.PI * 0.5;
    barrelMesh.position.set(0, L.axisY, 0);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const objArmorGeo = makeLatheProfile([
        [0, L.zBellMid + 0.008 * S],
        [L.rObj * 1.05, L.zBellMid + 0.008 * S],
        [L.rObj * 1.07, L.zFront - 0.036 * S],
        [L.rObj * 1.02, L.zFront - 0.026 * S],
        [0, L.zFront - 0.026 * S]
    ], 18);
    const objArmor = makeMesh('scope_objective_rubber_sleeve', objArmorGeo, matRubber);
    objArmor.rotation.x = Math.PI * 0.5;
    objArmor.position.set(0, L.axisY, 0);
    animGroup.add(objArmor);
    objArmorGeo.dispose();

    const objTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.zBellMid - 0.006 * S],
        [L.rObj * 1.06, L.zBellMid - 0.004 * S],
        [L.rObj * 1.06, L.zBellMid + 0.010 * S],
        [0, L.zBellMid + 0.010 * S]
    ], 18));
    const objTrim = makeMesh('scope_objective_brass_collar', objTrimGeo, matBrass);
    objTrim.rotation.x = Math.PI * 0.5;
    objTrim.position.set(0, L.axisY, 0);
    animGroup.add(objTrim);
    objTrimGeo.dispose();

    const eyecupGeo = makeLatheProfile([
        [L.rOcu * 0.78, L.zRear - 0.022 * S],
        [L.rOcu * 1.06, L.zRear - 0.022 * S],
        [L.rOcu * 1.08, L.zRear - 0.008 * S],
        [L.rOcu * 1.05, L.zRear + 0.014 * S],
        [L.rOcu * 0.80, L.zRear + 0.014 * S],
        [L.rOcu * 0.78, L.zRear - 0.022 * S]
    ], 18);
    const eyecup = markNamedPart(makeMesh('scope_rubber_eyecup', eyecupGeo, matRubber));
    eyecup.rotation.x = Math.PI * 0.5;
    eyecup.position.set(0, L.axisY, 0);
    animGroup.add(eyecup);
    eyecupGeo.dispose();

    const objCoreGeo = makeLatheProfile([
        [0, L.zFront - 0.032 * S],
        [L.rObj * 0.80, L.zFront - 0.032 * S],
        [L.rObj * 0.80, L.zFront - 0.024 * S],
        [0, L.zFront - 0.021 * S]
    ], 16);
    const objCore = markNamedPart(makeMesh('scope_objective_phosphor', objCoreGeo, matNvgCore, false));
    objCore.rotation.x = Math.PI * 0.5;
    objCore.position.set(0, L.axisY, 0);
    animGroup.add(objCore);
    objCoreGeo.dispose();

    const objGlassGeo = makeLatheProfile([
        [0, L.zFront - 0.020 * S],
        [L.rObj * 0.83, L.zFront - 0.020 * S],
        [L.rObj * 0.72, L.zFront - 0.013 * S],
        [0, L.zFront - 0.010 * S]
    ], 16);
    const objGlass = markNamedPart(makeMesh('scope_objective_glass', objGlassGeo, matGlass, false));
    objGlass.rotation.x = Math.PI * 0.5;
    objGlass.position.set(0, L.axisY, 0);
    animGroup.add(objGlass);
    objGlassGeo.dispose();

    const ocuCoreGeo = makeLatheProfile([
        [0, L.zRear + 0.014 * S],
        [L.rOcu * 0.73, L.zRear + 0.014 * S],
        [L.rOcu * 0.73, L.zRear + 0.020 * S],
        [0, L.zRear + 0.020 * S]
    ], 16);
    const ocuCore = markNamedPart(makeMesh('scope_ocular_phosphor', ocuCoreGeo, matNvgCore, false));
    ocuCore.rotation.x = Math.PI * 0.5;
    ocuCore.position.set(0, L.axisY, 0);
    animGroup.add(ocuCore);
    ocuCoreGeo.dispose();

    mountSurfaceDecal('scope_ocular_reticle_decal', ocuCore, matReticleDecal, [L.rOcu * 1.30, L.rOcu * 1.30], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const ocuGlassGeo = makeLatheProfile([
        [0, L.zRear + 0.004 * S],
        [L.rOcu * 0.74, L.zRear + 0.008 * S],
        [L.rOcu * 0.74, L.zRear + 0.012 * S],
        [0, L.zRear + 0.012 * S]
    ], 16);
    const ocuGlass = makeMesh('scope_ocular_glass', ocuGlassGeo, matGlass, false);
    ocuGlass.rotation.x = Math.PI * 0.5;
    ocuGlass.position.set(0, L.axisY, 0);
    animGroup.add(ocuGlass);
    ocuGlassGeo.dispose();

    const zoomRingGeo = makeLatheProfile([
        [0, L.zOcuStart + 0.004 * S],
        [L.rTube * 1.34, L.zOcuStart + 0.006 * S],
        [L.rTube * 1.38, L.zOcuStart + 0.020 * S],
        [L.rTube * 1.34, L.zOcuStart + 0.036 * S],
        [0, L.zOcuStart + 0.038 * S]
    ], 16);
    const zoomRing = markNamedPart(makeMesh('scope_zoom_ring', zoomRingGeo, matRubber));
    zoomRing.rotation.x = Math.PI * 0.5;
    zoomRing.position.set(0, L.axisY, 0);
    animGroup.add(zoomRing);
    zoomRingGeo.dispose();

    const leverPts = [[-0.008 * S, 0], [0.008 * S, 0], [0.006 * S, 0.034 * S], [-0.006 * S, 0.034 * S]];
    const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverPts, 0.014 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S }));
    const throwLever = makeMesh('scope_zoom_throw_lever', leverGeo, matMetal);
    throwLever.position.set(L.rTube * 0.92, L.axisY + L.rTube * 0.92, L.zOcuStart + 0.020 * S);
    throwLever.rotation.z = -Math.PI * 0.25;
    animGroup.add(throwLever);
    leverGeo.dispose();

    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW, L.saddleH, L.saddleD, 0.010 * S, 2, 2.5));
    const saddleMesh = markNamedPart(makeMesh('scope_turret_saddle', saddleGeo, matBody));
    saddleMesh.position.set(0, L.axisY, L.saddleZ);
    animGroup.add(saddleMesh);
    saddleGeo.dispose();

    const turretTopPivot = mountPivotAtLocal('turret_top_pivot', animGroup, [0, L.axisY + L.saddleH * 0.46, L.saddleZ], {
        role: 'elevation_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const topBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.turretR * 1.18, -0.008 * S], [L.turretR * 1.18, 0.008 * S], [0, 0.008 * S]
    ], 16));
    turretTopPivot.add(makeMesh('scope_elevation_collar', topBaseGeo, matBrass));
    topBaseGeo.dispose();

    const topDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S], [L.turretR * 1.06, 0.008 * S], [L.turretR * 1.10, L.turretH * 0.55],
        [L.turretR * 1.02, L.turretH], [0, L.turretH]
    ], 16));
    const topDrum = markNamedPart(makeMesh('scope_elevation_turret', topDrumGeo, matRubber));
    turretTopPivot.add(topDrum);
    topDrumGeo.dispose();

    mountSurfaceDecal('scope_elevation_moa_decal', topDrum, matDialDecal, [L.turretR * 1.76, L.turretR * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: turretTopPivot
    });

    const windageGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.turretR * 1.10, -0.008 * S], [L.turretR * 1.12, 0.006 * S],
        [L.turretR * 0.98, 0.008 * S], [L.turretR * 1.02, L.turretH * 0.86], [0, L.turretH * 0.88]
    ], 16));
    const windageTurret = markNamedPart(makeMesh('scope_windage_turret', windageGeo, matRubber));
    windageTurret.rotation.z = Math.PI * 0.5;
    windageTurret.position.set(-L.saddleW * 0.46, L.axisY, L.saddleZ);
    animGroup.add(windageTurret);
    windageGeo.dispose();

    const windageRingGeo = makeLatheProfile([
        [0, 0], [L.turretR * 1.12, 0], [L.turretR * 1.12, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const windageRing = makeMesh('scope_windage_brass_ring', windageRingGeo, matBrass);
    windageRing.rotation.z = Math.PI * 0.5;
    windageRing.position.set(-L.saddleW * 0.48, L.axisY, L.saddleZ);
    animGroup.add(windageRing);
    windageRingGeo.dispose();

    const parallaxGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.turretR * 1.16, -0.008 * S], [L.turretR * 1.16, 0.010 * S],
        [L.turretR * 0.96, 0.012 * S], [L.turretR * 1.04, L.turretH * 0.92], [0, L.turretH * 0.96]
    ], 16));
    const parallaxDial = markNamedPart(makeMesh('scope_parallax_nvg_dial', parallaxGeo, matMetal));
    parallaxDial.rotation.z = -Math.PI * 0.5;
    parallaxDial.position.set(L.saddleW * 0.46, L.axisY, L.saddleZ);
    animGroup.add(parallaxDial);
    parallaxGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const statusLed = makeMesh('scope_nvg_status_led', ledGeo, matNvgCore, false);
    statusLed.position.set(L.saddleW * 0.46 + L.turretH * 0.94, L.axisY + 0.008 * S, L.saddleZ + 0.008 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    const railBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.railD, 0.005 * S, 2, 2.6));
    const railBase = markNamedPart(makeMesh('scope_picatinny_mount', railBaseGeo, matMetal));
    railBase.position.set(0, L.railY, (L.zRearRing + L.zFrontRing) * 0.5);
    animGroup.add(railBase);
    railBaseGeo.dispose();

    mountSurfaceDecal('scope_serial_badge', railBase, matSerialDecal, [L.railD * 0.56, L.railH * 0.72], {
        face: '+x', surfaceOffset: 0.0045
    });

    const clampLugGeo = makeRoundedBox(0.012 * S, 0.020 * S, 0.036 * S, 0.003 * S, 1, 2.4);
    for (const [li, lz] of [L.zRearRing, L.zFrontRing].entries()) {
        const qdLever = makeMesh(`scope_qd_lever_${li + 1}`, clampLugGeo, matRubber);
        qdLever.position.set(-L.railW * 0.5 - 0.004 * S, L.railY + 0.002 * S, lz);
        animGroup.add(qdLever);
    }
    clampLugGeo.dispose();

    const riserH = L.axisY - L.rTube * 0.85 - (L.railY + L.railH * 0.35);
    const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTube * 1.48, riserH + 0.024 * S, 0.034 * S, 0.005 * S, 2, 2.5));
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTube * 0.94, -0.016 * S], [L.rTube * 1.32, -0.016 * S],
        [L.rTube * 1.36, 0], [L.rTube * 1.32, 0.016 * S], [L.rTube * 0.94, 0.016 * S]
    ], 18));
    const flangeGeo = makeRoundedBox(L.rTube * 2.95, 0.014 * S, 0.030 * S, 0.003 * S, 1, 2.4);
    const boltGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.020 * S, 6);

    for (const [ri, rz] of [L.zRearRing, L.zFrontRing].entries()) {
        const riser = makeMesh(`scope_mount_riser_${ri + 1}`, riserGeo, matMetal);
        riser.position.set(0, L.railY + L.railH * 0.35 + riserH * 0.5, rz);
        animGroup.add(riser);

        const ring = markNamedPart(makeMesh(`scope_mount_ring_${ri + 1}`, ringGeo, matMetal));
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.axisY, rz);
        animGroup.add(ring);

        const flange = makeMesh(`scope_ring_flange_${ri + 1}`, flangeGeo, matMetal);
        flange.position.set(0, L.axisY, rz);
        animGroup.add(flange);

        for (const [si, sx] of [-1, 1].entries()) {
            const bolt = makeMesh(`scope_ring_bolt_${ri + 1}_${si + 1}`, boltGeo, matBrass);
            bolt.position.set(sx * L.rTube * 1.34, L.axisY + 0.004 * S, rz);
            animGroup.add(bolt);
        }
    }
    riserGeo.dispose();
    ringGeo.dispose();
    flangeGeo.dispose();
    boltGeo.dispose();

    const capFrontPivot = mountPivotAtLocal('cap_front_pivot', animGroup, [0, L.axisY + L.rObj * 0.98, L.zFront - 0.006 * S], {
        role: 'lens_cap_front', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-125, 0] }, defaultOpenRatio: capOpen
    });
    const capFrontOffset = makeOffsetGroup(capFrontPivot, 'cap_front_offset', { rot: [-capOpen * 1.92, 0, 0] });
    const hingeFrontGeo = makeLatheProfile([
        [0, -0.018 * S], [0.008 * S, -0.018 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const hingeFront = makeMesh('scope_front_cap_hinge', hingeFrontGeo, matMetal);
    hingeFront.rotation.z = Math.PI * 0.5;
    capFrontOffset.add(hingeFront);
    hingeFrontGeo.dispose();

    const frontCapGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rObj * 0.96, -0.006 * S], [L.rObj * 1.02, 0.002 * S],
        [L.rObj * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 18);
    const frontCapMesh = markNamedPart(makeMesh('scope_front_lens_cap', frontCapGeo, matRubber));
    frontCapMesh.rotation.x = Math.PI * 0.5;
    frontCapMesh.position.set(0, -L.rObj * 0.98, 0.010 * S);
    capFrontOffset.add(frontCapMesh);
    frontCapGeo.dispose();

    const frontTabGeo = makeRoundedBox(0.024 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const frontTab = makeMesh('scope_front_cap_tab', frontTabGeo, matBrass);
    frontTab.position.set(0, -L.rObj * 1.98, 0.010 * S);
    capFrontOffset.add(frontTab);
    frontTabGeo.dispose();

    const capRearPivot = mountPivotAtLocal('cap_rear_pivot', animGroup, [0, L.axisY + L.rOcu * 0.98, L.zRear - 0.014 * S], {
        role: 'lens_cap_rear', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [0, 125] }, defaultOpenRatio: capOpen
    });
    const capRearOffset = makeOffsetGroup(capRearPivot, 'cap_rear_offset', { rot: [capOpen * 1.92, 0, 0] });
    const hingeRearGeo = makeLatheProfile([
        [0, -0.015 * S], [0.007 * S, -0.015 * S], [0.007 * S, 0.015 * S], [0, 0.015 * S]
    ], 10);
    const hingeRear = makeMesh('scope_rear_cap_hinge', hingeRearGeo, matMetal);
    hingeRear.rotation.z = Math.PI * 0.5;
    capRearOffset.add(hingeRear);
    hingeRearGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rOcu * 0.90, -0.010 * S], [L.rOcu * 1.02, -0.002 * S],
        [L.rOcu * 0.96, 0.006 * S], [0, 0.006 * S]
    ], 16);
    const rearCapMesh = markNamedPart(makeMesh('scope_rear_lens_cap', rearCapGeo, matRubber));
    rearCapMesh.rotation.x = Math.PI * 0.5;
    rearCapMesh.position.set(0, -L.rOcu * 0.98, -0.010 * S);
    capRearOffset.add(rearCapMesh);
    rearCapGeo.dispose();

    if (L.hasIrIlluminator) {
        const irX = L.rTube * 1.38 + L.irPodR * 1.05;
        const irY = L.axisY + 0.016 * S;
        const irZ = L.zFrontRing + 0.015 * S;

        const irBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.028 * S, 0.004 * S, 2, 2.4));
        const irBracket = makeMesh('scope_ir_mount_bracket', irBracketGeo, matMetal);
        irBracket.position.set(irX * 0.56, L.axisY + 0.010 * S, L.zFrontRing);
        animGroup.add(irBracket);
        irBracketGeo.dispose();

        const irBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.irPodLen * 0.45],
            [L.irPodR * 0.88, -L.irPodLen * 0.45],
            [L.irPodR * 0.95, -L.irPodLen * 0.30],
            [L.irPodR * 0.92, L.irPodLen * 0.20],
            [L.irPodR * 1.20, L.irPodLen * 0.36],
            [L.irPodR * 1.20, L.irPodLen * 0.55],
            [L.irPodR * 0.92, L.irPodLen * 0.55],
            [L.irPodR * 0.88, L.irPodLen * 0.42],
            [0, L.irPodLen * 0.42]
        ], 16));
        const irPod = markNamedPart(makeMesh('scope_ir_illuminator_pod', irBodyGeo, matBody));
        irPod.rotation.x = Math.PI * 0.5;
        irPod.position.set(irX, irY, irZ);
        animGroup.add(irPod);
        irBodyGeo.dispose();

        const irBezelGeo = makeLatheProfile([
            [L.irPodR * 0.92, L.irPodLen * 0.50],
            [L.irPodR * 1.24, L.irPodLen * 0.50],
            [L.irPodR * 1.24, L.irPodLen * 0.57],
            [L.irPodR * 0.92, L.irPodLen * 0.57]
        ], 14);
        const irBezel = makeMesh('scope_ir_emitter_bezel', irBezelGeo, matBrass);
        irBezel.rotation.x = Math.PI * 0.5;
        irBezel.position.set(irX, irY, irZ);
        animGroup.add(irBezel);
        irBezelGeo.dispose();

        const irLensGeo = makeLatheProfile([
            [0, L.irPodLen * 0.41], [L.irPodR * 0.86, L.irPodLen * 0.41],
            [L.irPodR * 0.86, L.irPodLen * 0.48], [0, L.irPodLen * 0.50]
        ], 12);
        const irLens = makeMesh('scope_ir_emitter_lens', irLensGeo, matNvgCore, false);
        irLens.rotation.x = Math.PI * 0.5;
        irLens.position.set(irX, irY, irZ);
        animGroup.add(irLens);
        irLensGeo.dispose();

        const cablePts = [
            [irX, irY, irZ - L.irPodLen * 0.42],
            [irX + 0.010 * S, irY - 0.012 * S, (irZ - L.irPodLen * 0.42 + L.saddleZ) * 0.5],
            [L.saddleW * 0.48, L.axisY - 0.018 * S, L.saddleZ + 0.018 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, 0.0045 * S, 12, 6);
        animGroup.add(makeMesh('scope_ir_pressure_cable', cableGeo, matRubber));
        cableGeo.dispose();

        const miniRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.054 * S, 0.0025 * S, 1, 2.4));
        const miniRail = markNamedPart(makeMesh('scope_top_mini_rail', miniRailGeo, matMetal));
        miniRail.position.set(0, L.axisY + L.rTube * 1.36, L.zFrontRing);
        animGroup.add(miniRail);
        miniRailGeo.dispose();

        addSocket('optic_rail', animGroup, [0, L.axisY + L.rTube * 1.44, L.zFrontRing], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addSocket('pickup_center', animGroup, [0, L.axisY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_scope_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}