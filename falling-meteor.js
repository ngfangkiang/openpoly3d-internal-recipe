// Asset: falling_meteor | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: #7 projectile_ammo | Rig: projectile_flight | Pivot: center (+Z flight)
export const meta = {
    id: 'falling_meteor',
    name: 'Falling Meteor',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'meteor', 'fire', 'volcanic', 'celestial', 'impact', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        meteorType: { type: 'select', group: 'style', default: 'solar_magma', options: ['solar_magma', 'void_comet', 'emerald_fel', 'frost_bolide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tailLength: { type: 'number', group: 'proportion', default: 0.92, min: 0.68, max: 1.10, step: 0.06 },
        flameVanes: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasDebrisRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Magma Meteor', values: { meteorType: 'solar_magma', accentColor: '', tailLength: 0.92, flameVanes: 4, hasDebrisRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fireball', values: { meteorType: 'solar_magma', accentColor: '', tailLength: 0.68, flameVanes: 3, hasDebrisRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Void Comet', values: { meteorType: 'void_comet', accentColor: '', tailLength: 1.10, flameVanes: 5, hasDebrisRing: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Incandescent Nightfall', values: { meteorType: 'solar_magma', accentColor: '#FF6B00', tailLength: 0.98, flameVanes: 4, hasDebrisRing: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Fel Star Bolide', values: { meteorType: 'emerald_fel', accentColor: '#39FF14', tailLength: 0.80, flameVanes: 5, hasDebrisRing: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['impact_crater_debris', 'arcane_fireball_bolt', 'volcanic_lava_golem', 'celestial_star_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeSmoothBlob, makeBeveledExtrude, makeDiamondBlade,
        makeTaperedTube, makeErodedVortexGeo, makeVolumetricShellPair,
        makeVfxAlphaGradient, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const meteorType = pick(options.meteorType, ['solar_magma', 'void_comet', 'emerald_fel', 'frost_bolide'], 'solar_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tailLength = clamp(options.tailLength, 0.68, 1.10, 0.92);
    const flameVanes = clampInt(options.flameVanes, 3, 5, 4);
    const hasDebrisRing = options.hasDebrisRing !== undefined ? Boolean(options.hasDebrisRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ meteorType, accentColor, tailLength, flameVanes, hasDebrisRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        solar_magma: {
            basalt: '#3D373B', scorch: '#241F24', iron: '#8D98A6',
            core: '#FF9E2C', flame: '#FF5A1F', halo: '#FFD166',
            ramp: ['#FFF5CC', '#FFB703', '#FB5607', '#7A160A']
        },
        void_comet: {
            basalt: '#2E2B3D', scorch: '#1B1829', iron: '#9AA4C4',
            core: '#C77DFF', flame: '#7B2CBF', halo: '#E0AAFF',
            ramp: ['#F8EDFF', '#C77DFF', '#7B2CBF', '#240046']
        },
        emerald_fel: {
            basalt: '#2F3633', scorch: '#1B221F', iron: '#8FA69B',
            core: '#70E000', flame: '#38B000', halo: '#CCFF33',
            ramp: ['#EEFFCC', '#9EF01A', '#38B000', '#004B23']
        },
        frost_bolide: {
            basalt: '#465466', scorch: '#2A3442', iron: '#C2D4E6',
            core: '#00E5FF', flame: '#2F81F7', halo: '#B8F2FF',
            ramp: ['#F0FDFF', '#72EFDD', '#2F81F7', '#103783']
        }
    };
    const pal = PALETTES[meteorType] || PALETTES.solar_magma;
    const coreHex = resolveHex(accentColor, pal.core);
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        S,
        totalLen: tailLength * S,
        halfL: tailLength * 0.5 * S,
        rHead: 0.165 * S,
        rCore: 0.148 * S,
        rCollar: 0.185 * S,
        rTailBase: 0.125 * S,
        rTailTip: 0.024 * S,
        rRing: 0.235 * S,
        headZ: tailLength * 0.24 * S,
        collarZ: tailLength * 0.14 * S,
        tailStartZ: tailLength * 0.12 * S,
        tailTipZ: -tailLength * 0.52 * S,
        noseZ: tailLength * 0.24 * S + 0.185 * S,
        vaneLen: tailLength * 0.44 * S,
        flameVanes,
        hasDebrisRing
    });

    const matBasalt = makeMat('mat_meteor_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoAxis: 'radial_y'
    });
    const matScorch = makeMat('mat_meteor_scorch', 'secondary_trim', {
        color: pal.scorch, roughness: 0.78, metalness: 0.06, microKind: 'stone', aoAxis: 'radial_y'
    });
    const matStarIron = makeMat('mat_meteor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCore = makeMat('mat_meteor_core', 'emissive_core', {
        color: coreHex, roughness: 0.16, metalness: 0.10, aoAxis: 'uniform',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.48,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const flameTex = makeVfxAlphaGradient('stylized_flame', { size: 128, wrap: 'repeat', steps: 4, colorRamp: pal.ramp });
    const matFlameMask = makeMat('mat_meteor_flame', 'emissive_core', {
        color: flameHex, map: flameTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.28, metalness: 0.04, aoAxis: 'uniform',
        emissive: flameHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.38,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    registerMaterialEffect(matFlameMask, {
        scrollUV: [0, -1.6], pulseHz: roleProfile.materialEffects.pulseHz, pulseAmpRange: [0.88, 1.18]
    });

    const haloTex = makeVfxAlphaGradient('vertical_fade', { size: 128, wrap: 'clamp', colorRamp: pal.ramp });
    const matHalo = makeMat('mat_meteor_halo', 'glass_clear', {
        color: pal.halo, map: haloTex, transparent: true, opacity: 0.34,
        depthWrite: false, side: THREE.FrontSide, roughness: 0.14, metalness: 0.05, aoAxis: 'uniform',
        emissive: pal.halo, emissiveIntensity: nightMode ? 0.90 : 0.28,
        dayEmissive: pal.halo, dayEmissiveIntensity: 0.28,
        nightEmissive: pal.halo, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });
    registerMaterialEffect(matHalo, { scrollUV: [0, -1.1], pulseHz: 1.8, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.meteorType] || PALETTES.solar_magma;
        const cHex = rHex(applied.accentColor, p.core);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_meteor_basalt) matByName.mat_meteor_basalt.color.set(p.basalt);
        if (matByName.mat_meteor_scorch) matByName.mat_meteor_scorch.color.set(p.scorch);
        if (matByName.mat_meteor_iron) matByName.mat_meteor_iron.color.set(p.iron);
        if (matByName.mat_meteor_core) {
            matByName.mat_meteor_core.color.set(cHex);
            setDayEmissive(matByName.mat_meteor_core, cHex, 0.48);
            setNightEmissive(matByName.mat_meteor_core, cHex, 1.55);
        }
        if (matByName.mat_meteor_flame) {
            matByName.mat_meteor_flame.color.set(fHex);
            setDayEmissive(matByName.mat_meteor_flame, fHex, 0.38);
            setNightEmissive(matByName.mat_meteor_flame, fHex, 1.35);
        }
        if (matByName.mat_meteor_halo) {
            matByName.mat_meteor_halo.color.set(p.halo);
            setDayEmissive(matByName.mat_meteor_halo, p.halo, 0.28);
            setNightEmissive(matByName.mat_meteor_halo, p.halo, 0.90);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    // Stage 1: Molten Magma Core + Fractured Basalt Meteoroid Head (+Z)
    const coreGeo = makeSmoothBlob(L.rCore, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.12, seed: 11 });
    const coreMesh = markNamedPart(makeMesh('meteor_magma_core', coreGeo, matCore));
    coreMesh.position.set(0, 0, L.headZ);
    spinPivot.add(coreMesh);
    coreGeo.dispose();

    const hullGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeSmoothBlob(L.rHead, { wSeg: 12, hSeg: 9, amp: 0.15, freq: 2.3, scaleX: 1.04, scaleY: 0.98, scaleZ: 1.08, seed: 29 })),
        0.14
    );
    const hullMesh = markNamedPart(makeMesh('meteor_basalt_hull', hullGeo, matBasalt));
    hullMesh.position.set(0, 0, L.headZ - 0.012 * S);
    spinPivot.add(hullMesh);
    hullGeo.dispose();

    const plateSpecs = [
        { ang: 0.15, elev: 0.32, r: 0.082 * S, zOff: 0.032 * S, seed: 41 },
        { ang: 1.25, elev: -0.22, r: 0.076 * S, zOff: -0.014 * S, seed: 53 },
        { ang: 2.35, elev: 0.28, r: 0.085 * S, zOff: 0.018 * S, seed: 67 },
        { ang: 3.45, elev: -0.30, r: 0.074 * S, zOff: -0.025 * S, seed: 79 },
        { ang: 4.55, elev: 0.18, r: 0.080 * S, zOff: 0.026 * S, seed: 89 },
        { ang: 5.50, elev: -0.15, r: 0.070 * S, zOff: -0.018 * S, seed: 97 }
    ];
    for (let i = 0; i < plateSpecs.length; i++) {
        const ps = plateSpecs[i];
        const pGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(ps.r, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.8, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.24, seed: ps.seed })),
            0.12
        );
        const plate = makeMesh(`meteor_crust_plate_${i + 1}`, pGeo, i % 2 === 0 ? matBasalt : matScorch);
        const rad = L.rHead * 0.72;
        plate.position.set(
            Math.cos(ps.ang) * Math.cos(ps.elev) * rad,
            Math.sin(ps.ang) * Math.cos(ps.elev) * rad,
            L.headZ + ps.zOff
        );
        plate.rotation.set((rand() - 0.5) * 0.24, (rand() - 0.5) * 0.24, ps.ang);
        spinPivot.add(plate);
        pGeo.dispose();
    }

    const bowGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rHead * 0.88, 0.016 * S], [L.rHead * 0.76, 0.052 * S],
        [L.rHead * 0.44, 0.092 * S], [0, 0.112 * S]
    ], 10));
    bowGeo.rotateX(Math.PI * 0.5);
    const bowCap = markNamedPart(makeMesh('meteor_bow_cap', bowGeo, matScorch));
    bowCap.position.set(0, 0, L.headZ + L.rHead * 0.46);
    spinPivot.add(bowCap);
    bowGeo.dispose();

    const craterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.020 * S, 0], [0.036 * S, 0.008 * S], [0.044 * S, 0.020 * S],
        [0.034 * S, 0.026 * S], [0.018 * S, 0.010 * S], [0.020 * S, 0]
    ], 10));
    const craterCoords = [
        [0.105 * S, 0.072 * S, L.headZ + 0.048 * S, 0.75, 0.65],
        [-0.112 * S, -0.055 * S, L.headZ + 0.024 * S, -0.62, -0.82],
        [0.028 * S, -0.118 * S, L.headZ - 0.022 * S, -1.15, 0.25]
    ];
    for (let i = 0; i < craterCoords.length; i++) {
        const [cx, cy, cz, rx, ry] = craterCoords[i];
        const crater = makeMesh(`meteor_crater_rim_${i + 1}`, craterGeo, matScorch);
        crater.position.set(cx, cy, cz);
        crater.rotation.set(rx, ry, 0);
        spinPivot.add(crater);
    }
    craterGeo.dispose();

    const ironShardGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.115 * S, 0.028 * S, 0.038 * S, 0.024 * S, 0.48), 0.18);
    const ironSpecs = [
        [0.088 * S, 0.092 * S, L.headZ + 0.018 * S, -0.45, 0.30, -0.58],
        [-0.095 * S, 0.078 * S, L.headZ - 0.012 * S, -0.38, -0.40, 0.68],
        [-0.068 * S, -0.098 * S, L.headZ + 0.030 * S, 0.52, -0.25, 2.35],
        [0.098 * S, -0.062 * S, L.headZ - 0.032 * S, 0.42, 0.35, -2.15]
    ];
    for (let i = 0; i < ironSpecs.length; i++) {
        const [ix, iy, iz, rx, ry, rz] = ironSpecs[i];
        const shard = makeMesh(`meteor_star_iron_${i + 1}`, ironShardGeo, matStarIron);
        shard.position.set(ix, iy, iz);
        shard.rotation.set(rx, ry, rz);
        spinPivot.add(shard);
    }
    ironShardGeo.dispose();

    const facetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0.004 * S], [0.042 * S, 0.024 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
    ], 12));
    const oreFacet = markNamedPart(makeMesh('meteor_ore_facet', facetGeo, matStarIron));
    oreFacet.position.set(0, L.rHead * 0.86, L.headZ + 0.012 * S);
    spinPivot.add(oreFacet);
    facetGeo.dispose();

    const matGlyph = makeCanvasDecal('mat_meteor_glyph', (ctx2d, w, h) => {
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = Math.max(3, w * 0.055);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF5CC';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.62, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.lineTo(w * 0.38, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        size: 128, roughness: 0.20, metalness: 0.25, clipCircle: true,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('meteor_magma_glyph', oreFacet, matGlyph, [0.062 * S, 0.062 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: spinPivot
    });

    // Stage 2: Superheated Reentry Shock Collar + Optional Orbiting Debris Ring
    const shockCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rHead * 0.72, 0], [L.rCollar, 0.036 * S], [L.rCollar * 0.96, 0.082 * S],
        [L.rHead * 0.78, 0.115 * S], [L.rHead * 0.72, 0.095 * S]
    ], 14));
    shockCollarGeo.rotateX(Math.PI * 0.5);
    const shockCollar = markNamedPart(makeMesh('meteor_shock_collar', shockCollarGeo, matScorch));
    shockCollar.position.set(0, 0, L.collarZ - 0.06 * S);
    spinPivot.add(shockCollar);
    shockCollarGeo.dispose();

    // Stage 3: Helical Plasma Wake Ribbons
    for (let rIdx = 0; rIdx < 3; rIdx++) {
        const baseAng = (rIdx / 3) * Math.PI * 2;
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 16; k++) {
            const t = k / 16;
            const ang = baseAng + t * Math.PI * 2.4;
            const rad = L.rHead * (0.94 - t * 0.72);
            const z = L.headZ - t * (L.headZ - L.tailTipZ) * 0.88;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad, z]);
            rads.push((0.022 - t * 0.016) * S);
        }
        const ribGeo = makeTaperedTube(pts, rads, 18, 6, { profile: 'ribbon', aspect: 0.55, vfxFadeEnds: true });
        spinPivot.add(markNamedPart(makeMesh(`meteor_plasma_ribbon_${rIdx + 1}`, ribGeo, matCore, false)));
        ribGeo.dispose();
    }

    // Stage 4: Canted Flame Vanes, Tapered Tail Core, Volumetric Plume & Trailing Embers
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0.008 * S], [L.vaneLen * 0.26, 0.056 * S], [L.vaneLen * 0.42, 0.034 * S],
        [L.vaneLen * 0.68, 0.094 * S], [L.vaneLen * 0.82, 0.068 * S],
        [L.vaneLen, 0.118 * S], [L.vaneLen * 0.96, 0.010 * S], [L.vaneLen * 0.18, 0.004 * S]
    ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S }));
    for (let i = 0; i < L.flameVanes; i++) {
        const ang = (i / L.flameVanes) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`meteor_flame_vane_${i + 1}`, vaneGeo, matFlameMask, false));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.09, 0, ang);
        vane.position.set(Math.cos(ang) * L.rTailBase * 0.52, Math.sin(ang) * L.rTailBase * 0.52, L.tailStartZ - L.vaneLen);
        spinPivot.add(vane);
    }
    vaneGeo.dispose();

    const tailLen = L.tailStartZ - L.tailTipZ;
    const tailCoreGeo = makeLatheProfile([
        [0, 0], [L.rTailBase * 0.92, 0.02 * S], [L.rTailBase * 0.78, tailLen * 0.34],
        [L.rTailBase * 0.44, tailLen * 0.72], [L.rTailTip, tailLen * 0.94], [0, tailLen]
    ], 14);
    tailCoreGeo.rotateX(-Math.PI * 0.5);
    const tailCore = markNamedPart(makeMesh('meteor_tail_core', tailCoreGeo, matCore, false));
    tailCore.position.set(0, 0, L.tailStartZ);
    spinPivot.add(tailCore);
    tailCoreGeo.dispose();

    const plumeGeo = makeErodedVortexGeo(L.rCollar * 0.92, L.rTailTip * 1.1, tailLen * 1.04, {
        radialSeg: 16, heightSeg: 8, twistTurns: 0.85, waistPinch: 0.18, vfxFadeEnds: true
    });
    plumeGeo.rotateX(-Math.PI * 0.5);
    const plumePair = makeVolumetricShellPair('meteor_wake_plume', plumeGeo, matFlameMask, matHalo, {
        coreScale: 0.92, gltfSafeOpaqueCore: false
    });
    plumePair.group.position.set(0, 0, L.tailStartZ + 0.02 * S);
    spinPivot.add(markNamedPart(plumePair.group));
    plumeGeo.dispose();

    const emberGeo = makeFaceted(makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.22, freq: 3.1, seed: 131 }));
    const emberSpecs = [
        [0.105 * S, 0.068 * S, L.tailStartZ - tailLen * 0.42, 1.05],
        [-0.092 * S, -0.075 * S, L.tailStartZ - tailLen * 0.58, 0.92],
        [-0.064 * S, 0.088 * S, L.tailStartZ - tailLen * 0.74, 0.80],
        [0.052 * S, -0.062 * S, L.tailStartZ - tailLen * 0.88, 0.68]
    ];
    for (let i = 0; i < emberSpecs.length; i++) {
        const [ex, ey, ez, sc] = emberSpecs[i];
        const ember = makeMesh(`meteor_ember_${i + 1}`, emberGeo, i % 2 === 0 ? matCore : matScorch, false);
        ember.position.set(ex, ey, ez);
        ember.scale.setScalar(sc);
        ember.userData.allowFloat = true;
        spinPivot.add(ember);
    }
    emberGeo.dispose();

    if (L.hasDebrisRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.collarZ], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -32, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 8, 22);
        const shockRing = markNamedPart(makeMesh('meteor_shock_ring', ringGeo, matCore, false));
        shockRing.userData.allowFloat = true;
        corePivot.add(shockRing);
        ringGeo.dispose();

        const orbitGeo = bakeConvexEdgeHighlight(
            makeFaceted(makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.9, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.3, seed: 149 })),
            0.12
        );
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + 0.35;
            const sh = makeMesh(`meteor_orbit_shard_${i + 1}`, orbitGeo, i % 2 === 0 ? matBasalt : matStarIron);
            sh.position.set(Math.cos(a) * (L.rRing + 0.016 * S), Math.sin(a) * (L.rRing + 0.016 * S), (i % 2 === 0 ? 0.018 : -0.018) * S);
            sh.rotation.set(a * 0.4, a * 0.7, a);
            sh.userData.allowFloat = true;
            corePivot.add(sh);
        }
        orbitGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, L.noseZ], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, L.tailTipZ], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_meteor_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}