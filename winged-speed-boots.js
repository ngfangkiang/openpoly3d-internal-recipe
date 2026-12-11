// Asset: winged_speed_boots | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi pair of winged speed boots with articulated ankle wings, armored shin greaves, and orbiting speed-rune ring.

export const meta = {
    id: 'winged_speed_boots',
    name: 'Winged Speed Boots',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'speed_powerup'],
    sceneTags: ['boots', 'wings', 'speed', 'powerup', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hermes_crimson', options: ['hermes_crimson', 'zephyr_azure', 'valkyrie_ivory'] },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        bootHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasShinGuards: { type: 'boolean', group: 'structure', default: true },
        hasWindRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Hermes Sprint', values: { colorway: 'hermes_crimson', wingSpan: 1.0, bootHeight: 1.0, hasShinGuards: true, hasWindRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Runner', values: { colorway: 'hermes_crimson', wingSpan: 0.75, bootHeight: 0.85, hasShinGuards: false, hasWindRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Valkyrie Stride', values: { colorway: 'valkyrie_ivory', wingSpan: 1.35, bootHeight: 1.20, hasShinGuards: true, hasWindRing: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Zephyr Night Dash', values: { colorway: 'zephyr_azure', wingSpan: 1.15, bootHeight: 1.05, hasShinGuards: true, hasWindRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Unarmored Windwalker', values: { colorway: 'zephyr_azure', wingSpan: 1.25, bootHeight: 0.95, hasShinGuards: false, hasWindRing: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'golden_aegis_wings', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFaceted, makeFeatherGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hermes_crimson', 'zephyr_azure', 'valkyrie_ivory'], 'hermes_crimson');
    const wingSpan = clamp(options.wingSpan, 0.75, 1.35, 1.0);
    const bootHeight = clamp(options.bootHeight, 0.85, 1.20, 1.0);
    const hasShinGuards = options.hasShinGuards !== undefined ? Boolean(options.hasShinGuards) : true;
    const hasWindRing = options.hasWindRing !== undefined ? Boolean(options.hasWindRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, wingSpan, bootHeight, hasShinGuards, hasWindRing, nightMode, scale: S });

    const PALETTES = {
        hermes_crimson: {
            leather: '#C93B4B', cuff: '#5A3A22', sole: '#2E333B',
            hardware: '#D4A24C', feather: '#FFF6E5', covert: '#E8CFA0', core: '#FF9E2C'
        },
        zephyr_azure: {
            leather: '#2F6FD6', cuff: '#3A414A', sole: '#262B33',
            hardware: '#B8C4D0', feather: '#EEF5FB', covert: '#8FD3F4', core: '#00E5FF'
        },
        valkyrie_ivory: {
            leather: '#E6DFD3', cuff: '#6E4726', sole: '#3A414A',
            hardware: '#D4A24C', feather: '#FFF6E5', covert: '#D4A24C', core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hermes_crimson;

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const L = strictLayout({
        S,
        bootOffsetX: 0.112 * S,
        bootOffsetZ: 0.022 * S,
        soleH: 0.030 * S,
        midsoleH: 0.014 * S,
        footL: 0.250 * S,
        footW: 0.106 * S,
        rAnkle: 0.056 * S,
        rCalf: 0.072 * S,
        shaftTopY: (0.044 + 0.255 * bootHeight) * S,
        wingY: (0.044 + 0.165 * bootHeight) * S,
        wingZ: -0.022 * S,
        wingLen: 0.195 * S * wingSpan,
        rClasp: 0.028 * S,
        ringY: 0.046 * S,
        rRing: 0.295 * S
    });

    const matSole = makeMat('mat_boot_sole', 'secondary_trim', {
        color: pal.sole, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLeather = makeMat('mat_boot_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather', weathering: roleProfile.weatheringPreset
    });
    const matCuff = makeMat('mat_boot_cuff', 'cloth_accent', {
        color: pal.cuff, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_boot_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFeather = makeMat('mat_boot_feather', 'organic_skin', {
        color: pal.feather, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matCovert = makeMat('mat_boot_covert', 'secondary_trim', {
        color: pal.covert, roughness: 0.48, metalness: 0.12
    });
    const matCore = makeMat('mat_boot_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLiner = makeMat('mat_boot_liner', 'secondary_trim', {
        color: '#232026', roughness: 0.90, metalness: 0.0
    });

    const matEmblem = makeCanvasDecal('mat_boot_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#3B2818';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F5D37B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        ctx.moveTo(cx + rad * 0.36, cy - rad * 0.42);
        ctx.lineTo(cx - rad * 0.10, cy + rad * 0.02);
        ctx.lineTo(cx + rad * 0.16, cy + rad * 0.02);
        ctx.lineTo(cx - rad * 0.34, cy + rad * 0.46);
        ctx.lineTo(cx + rad * 0.04, cy + rad * 0.08);
        ctx.lineTo(cx - rad * 0.20, cy + rad * 0.08);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hermes_crimson;
        if (matByName.mat_boot_leather) matByName.mat_boot_leather.color.set(p.leather);
        if (matByName.mat_boot_cuff) matByName.mat_boot_cuff.color.set(p.cuff);
        if (matByName.mat_boot_sole) matByName.mat_boot_sole.color.set(p.sole);
        if (matByName.mat_boot_hardware) matByName.mat_boot_hardware.color.set(p.hardware);
        if (matByName.mat_boot_feather) matByName.mat_boot_feather.color.set(p.feather);
        if (matByName.mat_boot_covert) matByName.mat_boot_covert.color.set(p.covert);
        if (matByName.mat_boot_core) {
            matByName.mat_boot_core.color.set(p.core);
            setDayEmissive(matByName.mat_boot_core, p.core, 0.30);
            setNightEmissive(matByName.mat_boot_core, p.core, 1.45);
        }
    });

    const soleContour = [
        [-0.044 * S, -0.102 * S], [-0.052 * S, -0.055 * S], [-0.048 * S, 0.005 * S],
        [-0.056 * S, 0.072 * S], [-0.042 * S, 0.126 * S], [0, 0.144 * S],
        [0.042 * S, 0.126 * S], [0.056 * S, 0.072 * S], [0.048 * S, 0.005 * S],
        [0.052 * S, -0.055 * S], [0.044 * S, -0.102 * S], [0, -0.114 * S]
    ];
    const midsoleContour = soleContour.map(([px, pz]) => [px * 0.91, pz * 0.94]);

    const soleGeo = makeBeveledExtrude(soleContour, L.soleH, 0.005 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 });
    const midsoleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(midsoleContour, L.midsoleH, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 }));

    const vampPath = [
        [0, L.soleH + 0.042 * S, -0.088 * S],
        [0, L.soleH + 0.048 * S, -0.010 * S],
        [0, L.soleH + 0.036 * S, 0.068 * S],
        [0, L.soleH + 0.022 * S, 0.124 * S]
    ];
    const vampStations = [
        { t: 0.0, profile: 'd_trim', scaleX: 0.052 * S, scaleY: 0.046 * S },
        { t: 0.36, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.052 * S },
        { t: 0.74, profile: 'd_trim', scaleX: 0.054 * S, scaleY: 0.038 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.034 * S, scaleY: 0.020 * S }
    ];
    const vampGeo = makeLoftSurface(vampPath, vampStations, {
        tubularSeg: lodSeg(12, 8), radialSeg: lodSeg(14, 10), normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
    });

    const shaftBaseY = L.soleH + 0.022 * S;
    const shaftH = L.shaftTopY - shaftBaseY;
    const shaftGeo = makeLatheProfile([
        [0, shaftBaseY],
        [L.rAnkle * 0.96, shaftBaseY],
        [L.rAnkle, shaftBaseY + shaftH * 0.28],
        [L.rAnkle * 1.05, shaftBaseY + shaftH * 0.56],
        [L.rCalf, L.shaftTopY - 0.010 * S],
        [L.rCalf * 0.92, L.shaftTopY],
        [0, L.shaftTopY]
    ], lodSeg(16, 10), [0.92, 1.0, 1.06]);

    const linerGeo = makeLatheProfile([
        [0, L.shaftTopY - 0.038 * S],
        [L.rCalf * 0.74, L.shaftTopY - 0.038 * S],
        [L.rCalf * 0.78, L.shaftTopY + 0.004 * S],
        [0, L.shaftTopY + 0.004 * S]
    ], lodSeg(12, 8), [0.90, 1.0, 1.04]);

    const cuffGeo = makeLatheProfile([
        [L.rCalf * 0.84, L.shaftTopY - 0.052 * S],
        [L.rCalf * 1.18, L.shaftTopY - 0.048 * S],
        [L.rCalf * 1.24, L.shaftTopY - 0.022 * S],
        [L.rCalf * 1.18, L.shaftTopY + 0.012 * S],
        [L.rCalf * 0.90, L.shaftTopY + 0.016 * S],
        [L.rCalf * 0.84, L.shaftTopY + 0.004 * S],
        [L.rCalf * 0.84, L.shaftTopY - 0.052 * S]
    ], lodSeg(16, 10), [0.94, 1.0, 1.06]);

    const strap1Y = shaftBaseY + shaftH * 0.30;
    const strap2Y = shaftBaseY + shaftH * 0.62;
    const makeStrapGeo = (yPos, rMid) => makeLatheProfile([
        [rMid - 0.004 * S, yPos - 0.011 * S],
        [rMid + 0.009 * S, yPos - 0.010 * S],
        [rMid + 0.009 * S, yPos + 0.010 * S],
        [rMid - 0.004 * S, yPos + 0.011 * S],
        [rMid - 0.004 * S, yPos - 0.011 * S]
    ], lodSeg(14, 10), [0.93, 1.0, 1.07]);
    const strap1Geo = makeStrapGeo(strap1Y, L.rAnkle * 1.01);
    const strap2Geo = makeStrapGeo(strap2Y, L.rAnkle * 1.09);

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.028 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    const heelCounterGeo = makeTaperedTube([
        [0, L.soleH + 0.010 * S, -0.088 * S],
        [0, L.soleH + 0.068 * S, -0.066 * S],
        [0, L.shaftTopY - 0.048 * S, -0.072 * S]
    ], [0.022 * S, 0.016 * S, 0.014 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 0, -1] });

    const tongueGeo = makeCurvedPatch(0.068 * S, 0.072 * S, 0.012 * S, 1.6, 0.6, { segX: 8, segY: 6, oval: 0.45 });
    const claspGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rClasp * 0.92, -0.012 * S], [L.rClasp, 0],
        [L.rClasp * 0.92, 0.014 * S], [0, 0.014 * S]
    ], lodSeg(14, 10)));
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0));

    const toeCapGeo = hasShinGuards
        ? bakeConvexEdgeHighlight(makeCurvedPatch(0.086 * S, 0.054 * S, 0.010 * S, 2.2, 1.5, { segX: 8, segY: 6, oval: 0.55 }))
        : null;
    const shinGreaveGeo = hasShinGuards
        ? bakeConvexEdgeHighlight(makeCurvedPatch(0.082 * S, shaftH * 0.62, 0.012 * S, 1.9, 0.35, { segX: 8, segY: 8, oval: 0.25 }))
        : null;
    const heelVentGeo = hasShinGuards
        ? bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.042 * S, 0.012 * S], [0.036 * S, 0.052 * S], [-0.008 * S, 0.034 * S]
        ], 0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }))
        : null;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bootGrp = markNamedPart(makeGroup(`boot_${side}`));
        bootGrp.position.set(sgn * L.bootOffsetX, 0, sgn * L.bootOffsetZ);
        bootGrp.rotation.y = sgn * 0.16;
        animGroup.add(bootGrp);

        const soleMesh = markNamedPart(makeMesh(`boot_sole_${side}`, soleGeo, matSole));
        soleMesh.position.set(0, L.soleH * 0.5 + 0.003 * S, 0);
        const midsoleMesh = makeMesh(`boot_midsole_${side}`, midsoleGeo, matHardware);
        midsoleMesh.position.set(0, L.soleH + L.midsoleH * 0.45, 0);

        const vampMesh = markNamedPart(makeMesh(`boot_vamp_${side}`, vampGeo, matLeather));
        const shaftMesh = markNamedPart(makeMesh(`boot_shaft_${side}`, shaftGeo, matLeather));
        const linerMesh = makeMesh(`boot_liner_${side}`, linerGeo, matLiner, false);
        const cuffMesh = markNamedPart(makeMesh(`boot_cuff_${side}`, cuffGeo, matCuff));
        const heelCounterMesh = makeMesh(`boot_heel_spine_${side}`, heelCounterGeo, matCuff);

        const tongueMesh = makeMesh(`boot_tongue_${side}`, tongueGeo, matLeather);
        tongueMesh.position.set(0, L.shaftTopY + 0.006 * S, L.rCalf * 1.02);
        tongueMesh.rotation.x = -0.18;

        const strap1 = makeMesh(`boot_strap_low_${side}`, strap1Geo, matCuff);
        const strap2 = makeMesh(`boot_strap_high_${side}`, strap2Geo, matCuff);

        const buckle1 = makeMesh(`boot_buckle_low_${side}`, buckleGeo, matHardware);
        buckle1.position.set(sgn * (L.rAnkle * 0.92), strap1Y, 0.036 * S);
        buckle1.rotation.y = sgn * 0.62;

        const buckle2 = makeMesh(`boot_buckle_high_${side}`, buckleGeo, matHardware);
        buckle2.position.set(sgn * (L.rAnkle * 1.02), strap2Y, 0.038 * S);
        buckle2.rotation.y = sgn * 0.62;

        bootGrp.add(soleMesh, midsoleMesh, vampMesh, shaftMesh, linerMesh, cuffMesh, heelCounterMesh, tongueMesh, strap1, strap2, buckle1, buckle2);

        for (let li = 0; li < 3; li++) {
            const lz = 0.018 * S + li * 0.022 * S;
            const ly = L.soleH + 0.056 * S - li * 0.007 * S;
            const laceGeo = makeTaperedTube([
                [-0.028 * S, ly, lz - 0.004 * S],
                [0, ly + 0.006 * S, lz + 0.004 * S],
                [0.028 * S, ly, lz - 0.004 * S]
            ], 0.0045 * S, 6, 6);
            bootGrp.add(makeMesh(`boot_lace_${side}_${li + 1}`, laceGeo, matHardware));
            laceGeo.dispose();
        }

        if (hasShinGuards && toeCapGeo && shinGreaveGeo && heelVentGeo) {
            const toeCap = markNamedPart(makeMesh(`boot_toecap_${side}`, toeCapGeo, matHardware));
            toeCap.position.set(0, L.soleH + 0.028 * S, 0.106 * S);
            toeCap.rotation.x = -0.58;

            const shinGreave = markNamedPart(makeMesh(`boot_shin_greave_${side}`, shinGreaveGeo, matHardware));
            shinGreave.position.set(0, shaftBaseY + shaftH * 0.56, L.rCalf * 0.96);
            shinGreave.rotation.x = -0.06;

            const shinGem = makeMesh(`boot_shin_gem_${side}`, gemGeo, matCore, false);
            shinGem.position.set(0, shaftBaseY + shaftH * 0.62, L.rCalf * 1.06);
            shinGem.scale.set(0.75, 1.35, 0.60);

            const heelVent = makeMesh(`boot_heel_vent_${side}`, heelVentGeo, matHardware);
            heelVent.position.set(0, L.soleH + 0.018 * S, -0.088 * S);
            heelVent.rotation.y = Math.PI;

            const heelGlow = makeMesh(`boot_heel_glow_${side}`, gemGeo, matCore, false);
            heelGlow.position.set(0, L.soleH + 0.036 * S, -0.114 * S);
            heelGlow.scale.set(0.70, 0.70, 0.55);

            bootGrp.add(toeCap, shinGreave, shinGem, heelVent, heelGlow);
        }

        const claspX = sgn * (L.rAnkle * 0.94);
        const claspMesh = markNamedPart(makeMesh(`boot_wing_clasp_${side}`, claspGeo, matHardware));
        claspMesh.position.set(claspX, L.wingY, L.wingZ);
        claspMesh.rotation.z = -sgn * Math.PI * 0.5;
        bootGrp.add(claspMesh);

        mountSurfaceDecal(`boot_wing_emblem_${side}`, claspMesh, matEmblem, [L.rClasp * 1.55, L.rClasp * 1.55], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0042 * S, parent: bootGrp
        });

        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bootGrp, [claspX + sgn * 0.008 * S, L.wingY, L.wingZ], {
            role: 'ankle_wing',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['y', 'z'],
            limitsDeg: side === 'l'
                ? { y: [-35, 25], z: [-20, 35] }
                : { y: [-25, 35], z: [-35, 20] },
            idleMotion: { swayAmpDeg: 9, swayHz: 1.8 }
        }));

        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [0.06, -sgn * (0.14 + (wingSpan - 1.0) * 0.15), sgn * 0.08],
            pos: [0, 0, 0]
        });

        const wingSpineGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.042 * S * wingSpan, 0.052 * S * wingSpan, -0.064 * S * wingSpan],
            [sgn * 0.072 * S * wingSpan, 0.112 * S * wingSpan, -0.135 * S * wingSpan]
        ], [0.011 * S, 0.008 * S, 0.004 * S], 8, 6);
        wingOffset.add(makeMesh(`boot_wing_spine_${side}`, wingSpineGeo, matHardware));
        wingSpineGeo.dispose();

        const primarySpecs = [
            { len: 1.05, w: 0.046, elev: 0.66, fanY: 0.44, zOff: -0.006, yOff: 0.012 },
            { len: 0.96, w: 0.044, elev: 0.44, fanY: 0.36, zOff: -0.005, yOff: 0.005 },
            { len: 0.84, w: 0.042, elev: 0.22, fanY: 0.28, zOff: -0.004, yOff: -0.003 },
            { len: 0.70, w: 0.038, elev: 0.02, fanY: 0.20, zOff: -0.003, yOff: -0.010 },
            { len: 0.56, w: 0.034, elev: -0.16, fanY: 0.14, zOff: -0.002, yOff: -0.016 }
        ];
        for (const [fi, f] of primarySpecs.entries()) {
            const fGeo = makeFeatherGeo(L.wingLen * f.len, f.w * S, 0.010 * S, {
                segL: 5, ringPts: 6, droop: 0.08, curveX: sgn * 0.06, side, style: 'avian_organic'
            });
            const fMesh = makeMesh(`boot_wing_primary_${side}_${fi + 1}`, fGeo, matFeather);
            fMesh.position.set(sgn * (0.004 + fi * 0.0018) * S, f.yOff * S, f.zOff * S);
            fMesh.rotation.order = 'YXZ';
            fMesh.rotation.set(-f.elev, Math.PI - sgn * f.fanY, sgn * (0.14 - fi * 0.04));
            wingOffset.add(fMesh);
            fGeo.dispose();
        }

        const covertSpecs = [
            { len: 0.56, w: 0.038, elev: 0.56, fanY: 0.48, yOff: 0.009 },
            { len: 0.48, w: 0.036, elev: 0.30, fanY: 0.40, yOff: 0.001 },
            { len: 0.38, w: 0.032, elev: 0.06, fanY: 0.32, yOff: -0.008 }
        ];
        for (const [ci, c] of covertSpecs.entries()) {
            const cGeo = makeFeatherGeo(L.wingLen * c.len, c.w * S, 0.009 * S, {
                segL: 4, ringPts: 6, droop: 0.06, curveX: sgn * 0.04, side, style: 'avian_organic'
            });
            const cMesh = makeMesh(`boot_wing_covert_${side}_${ci + 1}`, cGeo, matCovert);
            cMesh.position.set(sgn * (0.015 + ci * 0.0015) * S, c.yOff * S, -0.002 * S);
            cMesh.rotation.order = 'YXZ';
            cMesh.rotation.set(-c.elev, Math.PI - sgn * c.fanY, sgn * (0.18 - ci * 0.05));
            wingOffset.add(cMesh);
            cGeo.dispose();
        }

        addSocket(`vfx_trail_${side}`, bootGrp, [0, L.soleH + 0.04 * S, -0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    }

    soleGeo.dispose();
    midsoleGeo.dispose();
    vampGeo.dispose();
    shaftGeo.dispose();
    linerGeo.dispose();
    cuffGeo.dispose();
    strap1Geo.dispose();
    strap2Geo.dispose();
    buckleGeo.dispose();
    heelCounterGeo.dispose();
    tongueGeo.dispose();
    claspGeo.dispose();
    gemGeo.dispose();
    if (toeCapGeo) toeCapGeo.dispose();
    if (shinGreaveGeo) shinGreaveGeo.dispose();
    if (heelVentGeo) heelVentGeo.dispose();

    if (hasWindRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 32, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringPts = [];
        const ringSegs = lodSeg(24, 16);
        for (let i = 0; i < ringSegs; i++) {
            const a = (i / ringSegs) * Math.PI * 2;
            ringPts.push([Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0085 * S, ringSegs, 6, { closed: true, profile: 'strap' });
        const ringMesh = makeMesh('speed_aura_ring', ringGeo, matCore, false);
        ringMesh.userData.allowFloat = true;
        ringPivot.add(ringMesh);
        ringGeo.dispose();

        const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.018 * S, -0.010 * S], [0.024 * S, 0], [-0.018 * S, 0.010 * S], [-0.006 * S, 0]
        ], 0.008 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const chev = makeMesh(`speed_ring_chevron_${i + 1}`, chevGeo, matHardware, false);
            chev.position.set(Math.cos(a) * (L.rRing + 0.016 * S), 0, Math.sin(a) * (L.rRing + 0.016 * S));
            chev.rotation.y = -a + Math.PI * 0.5;
            chev.userData.allowFloat = true;
            ringPivot.add(chev);
        }
        chevGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.shaftTopY * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_boots_main', type: 'box', parentNode: animGroup, layer: 'pickup' });
    addCollider({
        name: 'col_boots_wings', type: 'box', parentNode: animGroup,
        center: [0, L.wingY + 0.04 * S, -0.08 * S],
        halfExtents: [L.bootOffsetX + L.wingLen * 0.55, 0.10 * S, 0.12 * S],
        layer: 'pickup'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}