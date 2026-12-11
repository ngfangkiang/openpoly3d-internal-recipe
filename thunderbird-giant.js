// Asset: thunderbird_giant | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02c_aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Giant mythical storm raptor with 3-stage Z-fold avian plumage, articulated neck/tail/talons, and tribal storm crests.

export const meta = {
    id: 'thunderbird_giant',
    name: 'Thunderbird Giant',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'storm_lightning_aura', 'wing_glide'],
    sceneTags: ['avian', 'thunderbird', 'giant_bird', 'raptor', 'storm', 'lightning', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_cobalt', options: ['storm_cobalt', 'solar_amber', 'obsidian_tempest'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.1, step: 0.25 },
        wingFold: { type: 'number', group: 'proportion', default: 0.10, min: 0.0, max: 0.70, step: 0.15 },
        crestStyle: { type: 'select', group: 'structure', default: 'lightning_crown', options: ['lightning_crown', 'swept_plume', 'horned_raptor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Storm Sovereign', values: { colorway: 'storm_cobalt', accentColor: '', wingSpan: 2.6, wingFold: 0.10, crestStyle: 'lightning_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Diving Falcon', values: { colorway: 'solar_amber', accentColor: '', wingSpan: 2.1, wingFold: 0.55, crestStyle: 'swept_plume', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Sky Titan', values: { colorway: 'obsidian_tempest', accentColor: '', wingSpan: 3.1, wingFold: 0.05, crestStyle: 'lightning_crown', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Tempest Surge', values: { colorway: 'storm_cobalt', accentColor: '#00E5FF', wingSpan: 2.75, wingFold: 0.15, crestStyle: 'lightning_crown', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Horned Sunbird', values: { colorway: 'solar_amber', accentColor: '#FF9E2C', wingSpan: 2.45, wingFold: 0.35, crestStyle: 'horned_raptor', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['storm_totem_pillar', 'cloud_roc_mount', 'tempest_feathered_wings', 'lightning_bolt_spear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo, buildCreatureTail, makeSculptedPawOrHoof,
        makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_cobalt', 'solar_amber', 'obsidian_tempest'], 'storm_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 2.1, 3.1, 2.6);
    const wingFold = clamp(options.wingFold, 0.0, 0.70, 0.10);
    const crestStyle = pick(options.crestStyle, ['lightning_crown', 'swept_plume', 'horned_raptor'], 'lightning_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, crestStyle, nightMode, scale: S });

    const PALETTES = {
        storm_cobalt: {
            plumage: '#244A7A', breast: '#DCE8F5', primary: '#1A345C', covert: '#356BA6',
            tip: '#7CC6F2', beak: '#D99E32', brass: '#D4A24C', iron: '#343D4A', leather: '#5A3A22', glow: '#00E5FF'
        },
        solar_amber: {
            plumage: '#8F3524', breast: '#F7E3C6', primary: '#632118', covert: '#C45A28',
            tip: '#F2B84B', beak: '#E0AA3E', brass: '#D8A84E', iron: '#3E332E', leather: '#633B22', glow: '#FF9E2C'
        },
        obsidian_tempest: {
            plumage: '#2B2E3B', breast: '#B9C4D6', primary: '#1B1E29', covert: '#454C66',
            tip: '#8C7AE6', beak: '#C9A24B', brass: '#C79B42', iron: '#2A2D36', leather: '#473124', glow: '#9D6BFF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.storm_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyLen = 1.18 * S;
    const chestRx = 0.27 * S;
    const chestRy = 0.30 * S;
    const halfSpan = Math.max(0.75 * S, wingSpan * 0.5 * S - chestRx * 0.78);

    const L = strictLayout({
        S,
        bodyLen,
        halfL: bodyLen * 0.5,
        chestRx,
        chestRy,
        headLen: 0.42 * S,
        craniumW: 0.25 * S,
        craniumH: 0.23 * S,
        wingSpanMeters: wingSpan * S,
        humerusLen: halfSpan * 0.32,
        radiusLen: halfSpan * 0.36,
        manusLen: halfSpan * 0.32,
        tailLen: 0.58 * S,
        rThigh: 0.088 * S,
        rAnkleRing: 0.042 * S,
        rCharmOrb: 0.036 * S
    });

    const matPlumage = makeMat('mat_tb_plumage', 'organic_skin', { color: pal.plumage, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold' });
    const matBreast = makeMat('mat_tb_breast', 'organic_skin', { color: pal.breast, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_tb_primary_feather', 'primary_surface', { color: pal.primary, roughness: 0.62, metalness: 0.06, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_tb_covert_feather', 'secondary_trim', { color: pal.covert, roughness: 0.68, metalness: 0.04, microKind: 'cloth_fold' });
    const matTip = makeMat('mat_tb_tip_feather', 'cloth_accent', { color: pal.tip, roughness: 0.56, metalness: 0.08 });
    const matBeak = makeMat('mat_tb_beak', 'organic_skin', { color: pal.beak, roughness: 0.34, metalness: 0.12, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_tb_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_tb_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matLeather = makeMat('mat_tb_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matGlow = makeMat('mat_tb_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.50,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.50, nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const sigilDecalMat = makeCanvasDecal('mat_tb_storm_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E2A3A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx + w * 0.04, cy - h * 0.30);
        ctx.lineTo(cx - w * 0.14, cy + h * 0.03);
        ctx.lineTo(cx - w * 0.01, cy + h * 0.03);
        ctx.lineTo(cx - w * 0.07, cy + h * 0.31);
        ctx.lineTo(cx + w * 0.15, cy - h * 0.04);
        ctx.lineTo(cx + w * 0.02, cy - h * 0.04);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tb_plumage) matByName.mat_tb_plumage.color.set(p.plumage);
        if (matByName.mat_tb_breast) matByName.mat_tb_breast.color.set(p.breast);
        if (matByName.mat_tb_primary_feather) matByName.mat_tb_primary_feather.color.set(p.primary);
        if (matByName.mat_tb_covert_feather) matByName.mat_tb_covert_feather.color.set(p.covert);
        if (matByName.mat_tb_tip_feather) matByName.mat_tb_tip_feather.color.set(p.tip);
        if (matByName.mat_tb_beak) matByName.mat_tb_beak.color.set(p.beak);
        if (matByName.mat_tb_brass) matByName.mat_tb_brass.color.set(p.brass);
        if (matByName.mat_tb_iron) matByName.mat_tb_iron.color.set(p.iron);
        if (matByName.mat_tb_leather) matByName.mat_tb_leather.color.set(p.leather);
        if (matByName.mat_tb_glow) {
            matByName.mat_tb_glow.color.set(g);
            setDayEmissive(matByName.mat_tb_glow, g, 0.50);
            setNightEmissive(matByName.mat_tb_glow, g, 1.75);
        }
        if (matByName.mat_tb_storm_sigil) {
            setDayEmissive(matByName.mat_tb_storm_sigil, g, 0.25);
            setNightEmissive(matByName.mat_tb_storm_sigil, g, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.75, 0.54, 0.04 * S, {
        dorsalRidge: 0.12, sternalKeel: 0.20, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('thunderbird_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 }), matPlumage));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.34);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);

    const breastGeo = makeCurvedPatch(sFront.rx * 1.48, L.bodyLen * 0.56, 0.014 * S, 1 / (sFront.rx * 0.95), 0.35 / L.bodyLen, { oval: 0.88 });
    const breastMesh = makeMesh('thunderbird_breast_plumage', breastGeo, matBreast);
    breastMesh.rotation.x = Math.PI * 0.5;
    breastMesh.position.set(0, sMid.botY + 0.014 * S, L.halfL * 0.10);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const bossGeo = makeLatheProfile([
        [0, -0.012 * S], [0.095 * S, -0.010 * S], [0.102 * S, 0.010 * S],
        [0.088 * S, 0.022 * S], [0, 0.024 * S]
    ], 16);
    const chestBoss = makeMesh('thunderbird_chest_medallion', bossGeo, matBrass);
    const bossPt = torsoSpec.evalSurfaceAt(L.halfL * 0.66, Math.PI * 0.82, 0.008 * S);
    chestBoss.position.set(0, bossPt[1] - 0.01 * S, bossPt[2] + 0.025 * S);
    chestBoss.rotation.x = Math.PI * 0.42;
    bodyOffset.add(chestBoss);
    bossGeo.dispose();
    mountSurfaceDecal('thunderbird_sigil_decal', chestBoss, sigilDecalMat, [0.155 * S, 0.155 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    for (let i = 0; i < 6; i++) {
        const u = i / 5;
        const zBack = L.halfL * (0.48 - u * 0.92);
        const sideSgn = i % 2 === 0 ? 1 : -1;
        const ang = sideSgn * (0.28 + (i % 3) * 0.16);
        const pt = torsoSpec.evalSurfaceAt(zBack, ang, -0.006 * S);
        const fGeo = makeFeatherGeo((0.28 + (1 - u) * 0.10) * S, 0.11 * S, 0.016 * S, {
            side: sideSgn > 0 ? 'l' : 'r', droop: 0.03 * S, style: 'plume_phoenix'
        });
        const fMesh = makeMesh(`mantle_feather_${i + 1}`, fGeo, i < 3 ? matCovert : matPrimary);
        fMesh.position.set(pt[0], pt[1], pt[2]);
        fMesh.rotation.set(0.18 + u * 0.08, Math.PI + sideSgn * 0.14, (rand() - 0.5) * 0.06);
        bodyOffset.add(fMesh);
        fGeo.dispose();
    }

    const charmStrapPts = [
        torsoSpec.evalSurfaceAt(L.halfL * 0.44, -0.45, 0.004 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.34, -1.32, 0.010 * S),
        torsoSpec.evalSurfaceAt(L.halfL * 0.24, -2.18, 0.006 * S)
    ];
    const charmStrapGeo = makeTaperedTube(charmStrapPts, [0.016 * S, 0.020 * S, 0.016 * S], 10, 6, { profile: 'strap', aspect: 0.35 });
    bodyOffset.add(makeMesh('asym_storm_bandolier', charmStrapGeo, matLeather));
    charmStrapGeo.dispose();

    const charmAnchor = torsoSpec.evalSurfaceAt(L.halfL * 0.34, -1.48, 0.024 * S);
    const charmCollarGeo = makeLatheProfile([
        [0, -0.02 * S], [0.044 * S, -0.018 * S], [0.048 * S, 0.014 * S], [0, 0.018 * S]
    ], 12);
    const charmCollar = makeMesh('asym_storm_totem_collar', charmCollarGeo, matBrass);
    charmCollar.position.set(charmAnchor[0], charmAnchor[1], charmAnchor[2]);
    charmCollar.rotation.z = Math.PI * 0.5;
    bodyOffset.add(charmCollar);
    charmCollarGeo.dispose();

    const charmCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCharmOrb, 0)));
    const charmCrystal = makeMesh('asym_storm_totem_crystal', charmCrystalGeo, matGlow, false);
    charmCrystal.position.set(charmAnchor[0] - 0.024 * S, charmAnchor[1] - 0.015 * S, charmAnchor[2]);
    bodyOffset.add(charmCrystal);
    charmCrystalGeo.dispose();

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.06 * S,
        embedHead: 0.04 * S,
        neckH: 0.32 * S,
        neckFwd: 0.22 * S,
        rBase: L.chestRy * 0.52,
        rMid: L.chestRy * 0.38,
        rTip: L.chestRy * 0.30,
        aspect: 1.08,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'thunderbird_neck'
    });
    markNamedPart(neckRes.neckPivot);

    for (let i = 0; i < 4; i++) {
        const u = 0.22 + i * 0.18;
        const nPt = neckRes.evalNeckAt(u, -0.008 * S);
        const hGeo = makeFeatherGeo((0.20 - i * 0.02) * S, 0.075 * S, 0.012 * S, { droop: 0.025 * S, style: 'plume_phoenix' });
        const hackle = makeMesh(`neck_hackle_${i + 1}`, hGeo, i % 2 === 0 ? matCovert : matTip);
        hackle.position.set(nPt.localPos[0], nPt.localPos[1], nPt.localPos[2]);
        hackle.rotation.set(0.32, Math.PI, 0);
        nPt.bone.add(hackle);
        hGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const u = 0.26 + i * 0.22;
        const vPt = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.006 * S);
        const gGeo = makeCurvedPatch(0.14 * S * (1 - i * 0.12), 0.075 * S, 0.012 * S, 1 / (0.14 * S), 0.2, { oval: 0.78 });
        const gorget = makeMesh(`neck_throat_gorget_${i + 1}`, gGeo, i === 0 ? matBrass : matBreast);
        gorget.position.set(vPt.localPos[0], vPt.localPos[1], vPt.localPos[2]);
        gorget.rotation.set(vPt.rotX + 0.15, 0, 0);
        vPt.bone.add(gorget);
        gGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.14 * S,
        snoutH: 0.16 * S,
        snoutDrop: 0.05 * S,
        browRidge: 0.16
    };
    const headMesh = markNamedPart(makeMesh('thunderbird_head', makeCreatureHeadLoft(headSpec), matPlumage));
    headPivot.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matPlumage, primary: matPlumage, trim: matBeak, horn: matBeak
    }, {
        archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'slit', browFierceness: 0.88
    });

    const beakBase = evalCreatureHeadPoint(headSpec, 0.62, 0, 0.004 * S);
    const beakTip = evalCreatureHeadPoint(headSpec, 0.98, 0, 0.002 * S);
    const beakHookGeo = makeTaperedTube([
        [0, beakBase[1] + 0.014 * S, beakBase[2] - 0.02 * S],
        [0, beakTip[1] + 0.010 * S, beakTip[2] + 0.03 * S],
        [0, beakTip[1] - 0.055 * S, beakTip[2] + 0.055 * S]
    ], [0.042 * S, 0.028 * S, 0.006 * S], 10, 8, { profile: 'd_trim', aspect: 1.25, normalHint: [0, 1, 0] });
    headPivot.add(makeMesh('thunderbird_beak_hook', beakHookGeo, matBeak));
    beakHookGeo.dispose();

    const cereGeo = makeCurvedPatch(0.11 * S, 0.065 * S, 0.012 * S, 1 / (0.10 * S), 0.3, { oval: 0.8 });
    const cereMesh = makeMesh('thunderbird_beak_cere', cereGeo, matBrass);
    cereMesh.position.set(0, beakBase[1] + 0.018 * S, beakBase[2] - 0.015 * S);
    cereMesh.rotation.x = -Math.PI * 0.36;
    headPivot.add(cereMesh);
    cereGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.44, sgn * 84, 0.004 * S);
        const cheekGeo = makeFeatherGeo(0.16 * S, 0.055 * S, 0.009 * S, { side: sgn > 0 ? 'l' : 'r', droop: 0.02 * S, style: 'avian_organic' });
        const cheekMesh = makeMesh(`head_cheek_tuft_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBreast);
        cheekMesh.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.set(0.12, Math.PI + sgn * 0.32, sgn * 0.14);
        headPivot.add(cheekMesh);
        cheekGeo.dispose();
    }

    if (crestStyle === 'lightning_crown') {
        const crownAngles = [-0.55, -0.26, 0, 0.26, 0.55];
        for (const [idx, yaw] of crownAngles.entries()) {
            const cPt = evalCreatureHeadPoint(headSpec, 0.32 + Math.abs(yaw) * 0.06, yaw * 68, -0.010 * S);
            const lenC = (0.30 - Math.abs(yaw) * 0.10) * S;
            const cGeo = makeFeatherGeo(lenC, 0.065 * S, 0.011 * S, { droop: -0.02 * S, style: 'plume_phoenix' });
            const cMesh = makeMesh(`crest_crown_feather_${idx + 1}`, cGeo, idx === 2 ? matTip : matCovert);
            cMesh.position.set(cPt[0], cPt[1], cPt[2]);
            cMesh.rotation.set(0.58 - Math.abs(yaw) * 0.20, Math.PI + yaw * 0.72, 0);
            headPivot.add(cMesh);
            cGeo.dispose();
        }
        for (const sgn of [-1, 1]) {
            const boltBase = evalCreatureHeadPoint(headSpec, 0.38, sgn * 38, -0.008 * S);
            const boltTip = [boltBase[0] + sgn * 0.14 * S, boltBase[1] + 0.17 * S, boltBase[2] - 0.18 * S];
            const boltGeo = makeLightningBoltGeo(boltBase, boltTip, { segments: 5, jaggedness: 0.028 * S, radius: 0.011 * S, branches: 0, seed: sgn > 0 ? 17 : 29 });
            headPivot.add(makeMesh(`crest_lightning_spire_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matGlow, false));
            boltGeo.dispose();
        }
    } else if (crestStyle === 'swept_plume') {
        const plumeAngles = [-0.48, -0.32, -0.16, 0, 0.16, 0.32, 0.48];
        for (const [idx, yaw] of plumeAngles.entries()) {
            const pPt = evalCreatureHeadPoint(headSpec, 0.28, yaw * 64, -0.010 * S);
            const lenP = (0.42 - Math.abs(yaw) * 0.18) * S;
            const pGeo = makeFeatherGeo(lenP, 0.058 * S, 0.010 * S, { droop: 0.065 * S, style: 'plume_phoenix' });
            const pMesh = makeMesh(`crest_swept_plume_${idx + 1}`, pGeo, idx % 2 === 0 ? matTip : matPrimary);
            pMesh.position.set(pPt[0], pPt[1], pPt[2]);
            pMesh.rotation.set(0.24, Math.PI + yaw * 0.55, 0);
            headPivot.add(pMesh);
            pGeo.dispose();
        }
    } else {
        for (const sgn of [-1, 1]) {
            const hBase = evalCreatureHeadPoint(headSpec, 0.40, sgn * 48, -0.012 * S);
            const hornGeo = makeTaperedTube([
                hBase,
                [hBase[0] + sgn * 0.11 * S, hBase[1] + 0.09 * S, hBase[2] - 0.09 * S],
                [hBase[0] + sgn * 0.17 * S, hBase[1] + 0.19 * S, hBase[2] - 0.22 * S]
            ], [0.030 * S, 0.020 * S, 0.006 * S], 10, 8);
            headPivot.add(makeMesh(`crest_raptor_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matIron));
            hornGeo.dispose();

            const ringGeo = makeLatheProfile([[0, -0.012 * S], [0.034 * S, -0.012 * S], [0.034 * S, 0.012 * S], [0, 0.012 * S]], 10);
            const ringMesh = makeMesh(`crest_horn_band_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass);
            ringMesh.position.set(hBase[0] + sgn * 0.04 * S, hBase[1] + 0.035 * S, hBase[2] - 0.035 * S);
            ringMesh.rotation.set(0.65, 0, -sgn * 0.55);
            headPivot.add(ringMesh);
            ringGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * (L.chestRx * 0.78), L.chestRy * 0.34, L.halfL * 0.26];
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matTip,
            frame: matPlumage
        }, {
            scale: S,
            style: 'plume_phoenix',
            scapularCount: 5,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 1.08
        });

        const pauldronGeo = makeCurvedPatch(0.22 * S, 0.16 * S, 0.018 * S, 1 / (0.20 * S), 0.35 / (0.16 * S), { oval: 0.78 });
        const pauldron = makeMesh(`wing_shoulder_guard_${side}`, pauldronGeo, matBrass);
        pauldron.position.set(chain.humerusEndLocal[0] * 0.35, 0.042 * S, 0.015 * S);
        pauldron.rotation.set(-Math.PI * 0.44, 0, -sgn * 0.22);
        chain.shoulderHost.add(pauldron);
        pauldronGeo.dispose();

        const arcGeo = makeLightningBoltGeo(
            [chain.radiusEndLocal[0] * 0.22, 0.025 * S, 0.02 * S],
            [chain.radiusEndLocal[0] * 0.92, 0.032 * S, 0.01 * S],
            { segments: 6, jaggedness: 0.024 * S, radius: 0.009 * S, branches: 0, seed: side === 'l' ? 41 : 73 }
        );
        chain.elbowHost.add(makeMesh(`wing_lightning_filament_${side}`, arcGeo, matGlow, false));
        arcGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matPlumage, {
        scale: S,
        style: 'terrestrial',
        name: 'thunderbird_tail',
        zAttach: -L.halfL * 0.78,
        length: L.tailLen,
        droopY: -0.04 * S,
        rMid: 0.082 * S,
        rTip: 0.046 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_steer', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 30], y: [-35, 35] } });
    }

    const tailFanYaws = [-0.54, -0.36, -0.18, 0, 0.18, 0.36, 0.54];
    for (const [idx, yaw] of tailFanYaws.entries()) {
        const lenF = (0.64 - Math.abs(yaw) * 0.18) * S;
        const tfGeo = makeFeatherGeo(lenF, 0.115 * S, 0.014 * S, { droop: 0.035 * S, style: 'plume_phoenix' });
        const tfMat = idx === 3 ? matTip : (idx % 2 === 0 ? matPrimary : matCovert);
        const tfMesh = makeMesh(`tail_rectrix_${idx + 1}`, tfGeo, tfMat);
        tfMesh.position.set(Math.sin(yaw) * 0.03 * S, 0.006 * S, 0.04 * S);
        tfMesh.rotation.set(0.06, Math.PI + yaw, 0);
        tailRes.tipBone.add(tfMesh);
        tfGeo.dispose();
    }

    const tailCovertYaws = [-0.34, -0.17, 0, 0.17, 0.34];
    for (const [idx, yaw] of tailCovertYaws.entries()) {
        const tcGeo = makeFeatherGeo(0.32 * S, 0.095 * S, 0.012 * S, { droop: 0.02 * S, style: 'avian_organic' });
        const tcMesh = makeMesh(`tail_covert_${idx + 1}`, tcGeo, matTip);
        tcMesh.position.set(Math.sin(yaw) * 0.022 * S, 0.028 * S, 0.05 * S);
        tcMesh.rotation.set(0.12, Math.PI + yaw * 0.85, 0);
        tailRes.tipBone.add(tcMesh);
        tcGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPos = [sgn * (L.chestRx * 0.56), sRear.botY + 0.03 * S, -L.halfL * 0.14];
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPos, {
            role: 'talon_tuck', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 35], z: [-20, 20] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.62, 0, sgn * 0.12], pos: [0, 0, 0] });

        const thighGeo = makeLatheProfile([
            [0, 0.02 * S], [L.rThigh * 0.92, 0.01 * S], [L.rThigh, -0.07 * S],
            [L.rThigh * 0.66, -0.17 * S], [0.036 * S, -0.22 * S], [0, -0.23 * S]
        ], 12);
        legOffset.add(makeMesh(`thunderbird_thigh_${side}`, thighGeo, matPlumage));
        thighGeo.dispose();

        const ringGeo = makeLatheProfile([
            [0, -0.016 * S], [L.rAnkleRing, -0.016 * S], [L.rAnkleRing * 1.06, 0],
            [L.rAnkleRing, 0.016 * S], [0, 0.016 * S]
        ], 12);
        const ankleRing = makeMesh(`thunderbird_ankle_ring_${side}`, ringGeo, matBrass);
        ankleRing.position.set(0, -0.215 * S, 0);
        legOffset.add(ankleRing);
        ringGeo.dispose();

        const tarsusGeo = makeTaperedTube([
            [0, -0.20 * S, 0], [0, -0.29 * S, 0.03 * S], [0, -0.37 * S, 0.06 * S]
        ], [0.032 * S, 0.026 * S, 0.024 * S], 8, 8);
        legOffset.add(makeMesh(`thunderbird_tarsus_${side}`, tarsusGeo, matBeak));
        tarsusGeo.dispose();

        const talonGrp = makeSculptedPawOrHoof(`thunderbird_talon_${side}`, 'reptile_talon', {
            primary: matBeak, skin: matBeak, claw: matIron, trim: matBeak
        }, { scale: 1.05 * S });
        talonGrp.position.set(0, -0.37 * S, 0.06 * S);
        talonGrp.rotation.x = 0.35;
        legOffset.add(talonGrp);
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.62, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.03 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyOffset, [0, sMid.topY + 0.02 * S, L.halfL * 0.06], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(torsoMesh, { name: 'col_thunderbird_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_thunderbird_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_thunderbird_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    const foldedWidth = Number((L.chestRx * 2 + (L.humerusLen + L.radiusLen) * (1 - wingFold * 0.65) * 1.15).toFixed(4));

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpanMeters.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth,
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}