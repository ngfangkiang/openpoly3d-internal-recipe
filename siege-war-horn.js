// Asset: siege_war_horn | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi siege war horn with carved bone body, riveted iron/bronze bands, heraldry plaque, energy rune core, and skinned war tassel.
export const meta = {
    id: 'siege_war_horn',
    name: 'Siege War Horn',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'sound_signal', 'energy_core'],
    sceneTags: ['weapon', 'horn', 'war_horn', 'siege', 'medieval', 'viking', 'dwarf', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.58, max: 0.86, step: 0.04 },
        hasSiegeSpikes: { type: 'boolean', group: 'structure', default: true },
        hasWarTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warlord Siege Horn', values: { rarity: 'legendary', accentColor: '', hornLength: 0.72, hasSiegeSpikes: true, hasWarTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Signal Horn', values: { rarity: 'rare', accentColor: '', hornLength: 0.58, hasSiegeSpikes: false, hasWarTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Titan Great Horn', values: { rarity: 'legendary', accentColor: '', hornLength: 0.86, hasSiegeSpikes: true, hasWarTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Night Call', values: { rarity: 'epic', accentColor: '#00E5FF', hornLength: 0.76, hasSiegeSpikes: true, hasWarTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ironbreaker Horn', values: { rarity: 'epic', accentColor: '#FF9E2C', hornLength: 0.66, hasSiegeSpikes: true, hasWarTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['siege_battering_ram', 'viking_round_shield', 'warlord_battle_axe', 'medieval_war_banner'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeTaperedTube, makeLatheProfile,
        makeBeveledExtrude, makeRoundedBox, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornLength = clamp(options.hornLength, 0.58, 0.86, 0.72);
    const hasSiegeSpikes = options.hasSiegeSpikes !== undefined ? Boolean(options.hasSiegeSpikes) : true;
    const hasWarTassel = options.hasWarTassel !== undefined ? Boolean(options.hasWarTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, hornLength, hasSiegeSpikes, hasWarTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { horn: '#E2D4BC', metal: '#A8B5C4', iron: '#3E4652', leather: '#5C3D26', cloth: '#2F6FD6', glow: '#2F81F7' },
        epic: { horn: '#D9CDB8', metal: '#C69546', iron: '#2F3340', leather: '#472E3B', cloth: '#7B3FA0', glow: '#A371F7' },
        legendary: { horn: '#EFE1C6', metal: '#D4A24C', iron: '#343A44', leather: '#5A3A22', cloth: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hornLen: hornLength * S,
        tGrip: 0.28,
        rMouth: 0.022 * S,
        rBell: 0.152 * S,
        gripLen: 0.175 * S,
        bandThick: 0.014 * S,
        hasSiegeSpikes,
        hasWarTassel
    });

    const evalHornFrame = (t) => {
        const u = t - L.tGrip;
        const z = u * L.hornLen;
        const y = L.hornLen * (0.34 * u * u + 0.08 * u);
        const dz = L.hornLen;
        const dy = L.hornLen * (0.68 * u + 0.08);
        const len = Math.hypot(dy, dz) || 1;
        const ty = dy / len;
        const tz = dz / len;
        const ny = tz;
        const nz = -ty;
        const bellExtra = t > 0.78 ? Math.pow((t - 0.78) / 0.22, 2) * 0.024 * S : 0;
        const r = S * (0.022 + 0.046 * t + 0.060 * Math.pow(t, 2.15)) + bellExtra;
        const latheRotX = Math.atan2(tz, ty);
        return { pos: [0, y, z], y, z, ty, tz, ny, nz, r, latheRotX };
    };

    const matHorn = makeMat('mat_horn_body', 'organic_skin', {
        color: pal.horn, roughness: 0.62, metalness: 0.04,
        microKind: 'horn_bone', weathering: roleProfile.weatheringPreset, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_horn_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_horn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_horn_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_horn_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCavity = makeMat('mat_horn_cavity', 'primary_surface', {
        color: '#20242C', roughness: 0.88, metalness: 0.06, aoBottom: 0.55, aoTop: 0.85
    });
    const matGem = makeMat('mat_horn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_body) matByName.mat_horn_body.color.set(p.horn);
        if (matByName.mat_horn_metal) matByName.mat_horn_metal.color.set(p.metal);
        if (matByName.mat_horn_iron) matByName.mat_horn_iron.color.set(p.iron);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_horn_cloth) matByName.mat_horn_cloth.color.set(p.cloth);
        if (matByName.mat_horn_gem) {
            matByName.mat_horn_gem.color.set(g);
            setDayEmissive(matByName.mat_horn_gem, g, 0.35);
            setNightEmissive(matByName.mat_horn_gem, g, 1.45);
        }
    });

    const spinePts = [];
    const spineRadii = [];
    const samples = 22;
    for (let i = 0; i <= samples; i++) {
        const t = i / samples;
        const f = evalHornFrame(t);
        spinePts.push(f.pos);
        spineRadii.push(f.r);
    }
    const hornGeo = makeTaperedTube(spinePts, spineRadii, lodSeg(26, 16), lodSeg(18, 12), {
        profile: 'round', capEnds: true, normalHint: [0, 1, 0]
    });
    const hornBody = markNamedPart(makeMesh('horn_body', hornGeo, matHorn));
    animGroup.add(hornBody);
    hornGeo.dispose();

    const fBell = evalHornFrame(1.0);
    const bellGroup = markNamedPart(makeGroup('horn_bell_assembly'));
    bellGroup.position.set(fBell.pos[0], fBell.pos[1], fBell.pos[2]);
    bellGroup.rotation.x = fBell.latheRotX;
    animGroup.add(bellGroup);

    const rOuterBell = fBell.r + 0.020 * S;
    const rInnerBell = fBell.r * 0.80;
    const bellRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.058 * S],
        [fBell.r * 0.86, -0.058 * S],
        [fBell.r * 0.94, -0.048 * S],
        [rOuterBell * 0.96, -0.016 * S],
        [rOuterBell, 0.004 * S],
        [rOuterBell * 0.97, 0.022 * S],
        [rInnerBell + 0.012 * S, 0.024 * S],
        [rInnerBell, 0.010 * S],
        [rInnerBell * 0.72, -0.036 * S],
        [0, -0.042 * S]
    ], lodSeg(24, 16), null, 34), 0.14);
    bellGroup.add(makeMesh('horn_bell_rim', bellRimGeo, matMetal));
    bellRimGeo.dispose();

    const cavityGeo = makeLatheProfile([
        [0, -0.092 * S],
        [rInnerBell * 0.34, -0.088 * S],
        [rInnerBell * 0.68, -0.044 * S],
        [rInnerBell * 0.96, 0.008 * S],
        [0, 0.008 * S]
    ], lodSeg(18, 12), null, 40);
    bellGroup.add(makeMesh('horn_bell_cavity', cavityGeo, matCavity, false));
    cavityGeo.dispose();

    const fMouth = evalHornFrame(0.0);
    const mouthGroup = markNamedPart(makeGroup('horn_mouthpiece_assembly'));
    mouthGroup.position.set(fMouth.pos[0], fMouth.pos[1], fMouth.pos[2]);
    mouthGroup.rotation.x = fMouth.latheRotX;
    animGroup.add(mouthGroup);

    const mouthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.082 * S],
        [0.028 * S, -0.082 * S],
        [0.032 * S, -0.072 * S],
        [0.024 * S, -0.056 * S],
        [0.016 * S, -0.036 * S],
        [0.020 * S, -0.012 * S],
        [L.rMouth + 0.012 * S, 0.004 * S],
        [L.rMouth + 0.010 * S, 0.022 * S],
        [0, 0.022 * S]
    ], lodSeg(18, 12), null, 34), 0.14);
    mouthGroup.add(makeMesh('horn_mouthpiece', mouthGeo, matMetal));
    mouthGeo.dispose();

    const mouthCupGeo = makeLatheProfile([
        [0, -0.072 * S],
        [0.018 * S, -0.083 * S],
        [0, -0.083 * S]
    ], 12);
    mouthGroup.add(makeMesh('horn_mouth_cup', mouthCupGeo, matCavity, false));
    mouthCupGeo.dispose();

    const fFerrule = evalHornFrame(0.07);
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [fFerrule.r + 0.010 * S, -0.018 * S],
        [fFerrule.r + 0.014 * S, 0],
        [fFerrule.r + 0.010 * S, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(16, 12), null, 34), 0.12);
    const ferruleMesh = makeMesh('horn_mouth_ferrule', ferruleGeo, matIron);
    ferruleMesh.position.set(fFerrule.pos[0], fFerrule.pos[1], fFerrule.pos[2]);
    ferruleMesh.rotation.x = fFerrule.latheRotX;
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const fGrip = evalHornFrame(L.tGrip);
    const gripGroup = markNamedPart(makeGroup('horn_grip_assembly'));
    gripGroup.position.set(fGrip.pos[0], fGrip.pos[1], fGrip.pos[2]);
    gripGroup.rotation.x = fGrip.latheRotX;
    animGroup.add(gripGroup);

    const rGripMid = fGrip.r + 0.010 * S;
    const halfGrip = L.gripLen * 0.5;
    const gripBarrelGeo = makeLatheProfile([
        [0, -halfGrip],
        [rGripMid * 0.90, -halfGrip],
        [rGripMid * 1.04, -halfGrip * 0.35],
        [rGripMid * 1.06, 0],
        [rGripMid * 1.04, halfGrip * 0.35],
        [rGripMid * 0.96, halfGrip],
        [0, halfGrip]
    ], lodSeg(18, 12), null, 40);
    gripGroup.add(makeMesh('horn_grip_barrel', gripBarrelGeo, matLeather));
    gripBarrelGeo.dispose();

    const spiralGeo = wrapRibbonOnSurface(
        (y) => {
            const u = Math.abs(y) / Math.max(halfGrip, 1e-4);
            return rGripMid * (1.06 - 0.12 * u * u);
        },
        -halfGrip * 0.86, halfGrip * 0.86,
        { turns: 4.5, samples: 44, thickness: 0.005 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    gripGroup.add(makeMesh('horn_grip_spiral', spiralGeo, matLeather));
    spiralGeo.dispose();

    for (const [tag, tCollar] of [['aft', 0.16], ['fore', 0.40]]) {
        const fc = evalHornFrame(tCollar);
        const rCol = fc.r + 0.015 * S;
        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S],
            [rCol * 0.92, -0.018 * S],
            [rCol * 1.06, -0.008 * S],
            [rCol * 1.06, 0.008 * S],
            [rCol * 0.94, 0.018 * S],
            [0, 0.018 * S]
        ], lodSeg(18, 12), null, 34), 0.14);
        const colMesh = markNamedPart(makeMesh(`horn_grip_collar_${tag}`, colGeo, matMetal));
        colMesh.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
        colMesh.rotation.x = fc.latheRotX;
        animGroup.add(colMesh);
        colGeo.dispose();
    }

    const bandDefs = [
        { name: 'horn_band_1', t: 0.54, halfH: 0.022 * S, mat: matIron, rivetCount: 4 },
        { name: 'horn_band_2', t: 0.74, halfH: 0.028 * S, mat: matMetal, rivetCount: 6 },
        { name: 'horn_band_3', t: 0.90, halfH: 0.026 * S, mat: matIron, rivetCount: 6 }
    ];
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

    for (const bd of bandDefs) {
        const fb = evalHornFrame(bd.t);
        const rOut = fb.r + L.bandThick;
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -bd.halfH],
            [rOut * 0.94, -bd.halfH],
            [rOut, -bd.halfH * 0.55],
            [rOut + 0.005 * S, 0],
            [rOut, bd.halfH * 0.55],
            [rOut * 0.94, bd.halfH],
            [0, bd.halfH]
        ], lodSeg(20, 14), null, 34), 0.14);
        const bandGroup = markNamedPart(makeGroup(`${bd.name}_grp`));
        bandGroup.position.set(fb.pos[0], fb.pos[1], fb.pos[2]);
        bandGroup.rotation.x = fb.latheRotX;
        bandGroup.add(makeMesh(bd.name, bandGeo, bd.mat));
        bandGeo.dispose();

        for (let k = 0; k < bd.rivetCount; k++) {
            const ang = (k / bd.rivetCount) * Math.PI * 2 + Math.PI / bd.rivetCount;
            const riv = makeMesh(`${bd.name}_rivet_${k}`, rivetGeo, bd.mat === matIron ? matMetal : matIron);
            riv.position.set(Math.cos(ang) * (rOut + 0.003 * S), 0, Math.sin(ang) * (rOut + 0.003 * S));
            bandGroup.add(riv);
        }
        animGroup.add(bandGroup);
    }

    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const riv = makeMesh(`horn_bell_rivet_${k}`, rivetGeo, matIron);
        riv.position.set(Math.cos(ang) * (rOuterBell - 0.002 * S), -0.016 * S, Math.sin(ang) * (rOuterBell - 0.002 * S));
        bellGroup.add(riv);
    }
    rivetGeo.dispose();

    const fCrestA = evalHornFrame(0.74);
    const fCrestB = evalHornFrame(0.94);
    const crestMidY = (fCrestA.y + fCrestA.ny * fCrestA.r + fCrestB.y + fCrestB.ny * fCrestB.r) * 0.5;
    const crestMidZ = (fCrestA.z + fCrestA.nz * fCrestA.r + fCrestB.z + fCrestB.nz * fCrestB.r) * 0.5;
    const crestSpan = Math.hypot(fCrestB.z - fCrestA.z, fCrestB.y - fCrestA.y);
    const crestPitch = -Math.atan2(fCrestB.y - fCrestA.y, fCrestB.z - fCrestA.z);
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-crestSpan * 0.52, -0.018 * S],
        [crestSpan * 0.48, -0.014 * S],
        [crestSpan * 0.54, 0.022 * S],
        [crestSpan * 0.14, 0.036 * S],
        [-crestSpan * 0.28, 0.026 * S],
        [-crestSpan * 0.56, 0.008 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
    const dorsalCrest = markNamedPart(makeMesh('horn_dorsal_crest', crestGeo, matMetal));
    dorsalCrest.position.set(0, crestMidY + 0.004 * S, crestMidZ);
    dorsalCrest.rotation.x = crestPitch;
    animGroup.add(dorsalCrest);
    crestGeo.dispose();

    const fGuardA = evalHornFrame(0.16);
    const fGuardB = evalHornFrame(0.54);
    const guardBarGeo = makeTaperedTube([
        [0, fGuardA.y - fGuardA.ny * (fGuardA.r + 0.004 * S), fGuardA.z - fGuardA.nz * (fGuardA.r + 0.004 * S)],
        [-0.032 * S, fGrip.y - fGrip.ny * (fGrip.r + 0.056 * S), fGrip.z - 0.015 * S],
        [-0.024 * S, fGuardB.y - fGuardB.ny * (fGuardB.r + 0.034 * S), fGuardB.z - 0.055 * S],
        [0, fGuardB.y - fGuardB.ny * (fGuardB.r + 0.004 * S), fGuardB.z - fGuardB.nz * (fGuardB.r + 0.004 * S)]
    ], [0.009 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 8, { profile: 'round', capEnds: true });
    const guardBar = markNamedPart(makeMesh('horn_knuckle_guard', guardBarGeo, matIron));
    animGroup.add(guardBar);
    guardBarGeo.dispose();

    const fPlaque = evalHornFrame(0.64);
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.086 * S, 0.007 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('horn_heraldry_plaque', plaqueGeo, matIron));
    plaqueMesh.position.set(fPlaque.r + 0.002 * S, fPlaque.y, fPlaque.z);
    plaqueMesh.rotation.x = -Math.atan2(fPlaque.ty, fPlaque.tz);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_horn_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.iron, primaryColor: pal.metal, accentColor: glowHex, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28 });
    mountSurfaceDecal('horn_heraldry_decal', plaqueMesh, crestMat, [0.062 * S, 0.052 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const fCore = evalHornFrame(0.74);
    const corePos = [
        0,
        fCore.y + fCore.ny * (fCore.r + L.bandThick + 0.022 * S),
        fCore.z + fCore.nz * (fCore.r + L.bandThick + 0.022 * S)
    ];
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [0.026 * S, -0.016 * S],
        [0.030 * S, 0],
        [0.022 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 12, null, 34), 0.14);
    const bezelMesh = makeMesh('horn_core_bezel', bezelGeo, matIron);
    bezelMesh.position.set(
        0,
        fCore.y + fCore.ny * (fCore.r + L.bandThick + 0.004 * S),
        fCore.z + fCore.nz * (fCore.r + L.bandThick + 0.004 * S)
    );
    bezelMesh.rotation.x = -Math.atan2(fCore.ty, fCore.tz);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, corePos, {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    corePivot.add(makeMesh('horn_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    for (const sx of [-1, 1]) {
        const rune = makeMesh(`horn_bell_rune_${sx > 0 ? 'l' : 'r'}`, runeGeo, matGem, false);
        rune.position.set(sx * (fCore.r + L.bandThick + 0.006 * S), fCore.y, fCore.z);
        animGroup.add(rune);
    }
    runeGeo.dispose();

    if (L.hasSiegeSpikes) {
        const fSpikeBand = evalHornFrame(0.90);
        const spikeGroup = markNamedPart(makeGroup('horn_siege_spikes'));
        spikeGroup.position.set(fSpikeBand.pos[0], fSpikeBand.pos[1], fSpikeBand.pos[2]);
        spikeGroup.rotation.x = fSpikeBand.latheRotX;
        animGroup.add(spikeGroup);

        const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S],
            [0.016 * S, -0.008 * S],
            [0.014 * S, 0.008 * S],
            [0.005 * S, 0.042 * S],
            [0, 0.052 * S]
        ], 6, null, 25), 0.16);
        const rSpikeBase = fSpikeBand.r + L.bandThick - 0.002 * S;
        const spikeAngles = [0, 60, 120, 180, 240, 300];
        for (let i = 0; i < spikeAngles.length; i++) {
            const rad = (spikeAngles[i] * Math.PI) / 180;
            const sp = makeMesh(`horn_siege_spike_${i}`, spikeGeo, matMetal);
            sp.position.set(Math.cos(rad) * rSpikeBase, 0, Math.sin(rad) * rSpikeBase);
            sp.rotation.z = -Math.PI * 0.5;
            sp.rotation.y = -rad;
            spikeGroup.add(sp);
        }
        spikeGeo.dispose();

        const fFin = evalHornFrame(0.54);
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.032 * S, -0.010 * S],
            [0.034 * S, -0.010 * S],
            [0.016 * S, 0.038 * S],
            [-0.022 * S, 0.022 * S]
        ], 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.14);
        const dorsalFin = makeMesh('horn_mid_war_fin', finGeo, matMetal);
        dorsalFin.position.set(
            0,
            fFin.y + fFin.ny * (fFin.r + L.bandThick),
            fFin.z + fFin.nz * (fFin.r + L.bandThick)
        );
        dorsalFin.rotation.x = -Math.atan2(fFin.ty, fFin.tz);
        animGroup.add(dorsalFin);
        finGeo.dispose();
    }

    if (L.hasWarTassel) {
        const fLugA = evalHornFrame(0.40);
        const fLugB = evalHornFrame(0.74);
        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const posLugA = [
            0,
            fLugA.y - fLugA.ny * (fLugA.r + 0.024 * S),
            fLugA.z - fLugA.nz * (fLugA.r + 0.024 * S)
        ];
        const posLugB = [
            0,
            fLugB.y - fLugB.ny * (fLugB.r + 0.026 * S),
            fLugB.z - fLugB.nz * (fLugB.r + 0.026 * S)
        ];
        const lugA = makeMesh('horn_sling_ring_aft', ringGeo, matMetal);
        lugA.position.set(posLugA[0], posLugA[1], posLugA[2]);
        lugA.rotation.y = Math.PI * 0.5;
        animGroup.add(lugA);

        const lugB = makeMesh('horn_sling_ring_fore', ringGeo, matMetal);
        lugB.position.set(posLugB[0], posLugB[1], posLugB[2]);
        lugB.rotation.y = Math.PI * 0.5;
        animGroup.add(lugB);
        ringGeo.dispose();

        const cordGeo = makeTaperedTube([
            posLugA,
            [0.010 * S, Math.min(posLugA[1], posLugB[1]) - 0.055 * S, (posLugA[2] + posLugB[2]) * 0.5],
            posLugB
        ], [0.006 * S, 0.007 * S, 0.006 * S], 14, 8, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('horn_braided_sling', cordGeo, matLeather));
        cordGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, -0.016 * S],
            [0.015 * S, -0.016 * S],
            [0.012 * S, 0.006 * S],
            [0, 0.008 * S]
        ], 10);
        const tasselCap = makeMesh('horn_tassel_cap', capGeo, matMetal);
        tasselCap.position.set(posLugB[0], posLugB[1] - 0.018 * S, posLugB[2]);
        animGroup.add(tasselCap);
        capGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [posLugB[0], posLugB[1] - 0.022 * S, posLugB[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('horn_war_tassel', [
            [0, 0, 0],
            [0.008 * S, -0.072 * S, -0.012 * S],
            [0.014 * S, -0.145 * S, -0.020 * S]
        ], [0.015 * S, 0.026 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    const muzzleZ = fBell.z + fBell.tz * 0.028 * S;
    const muzzleY = fBell.y + fBell.ty * 0.028 * S;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, muzzleY, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_siege_war_horn', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}