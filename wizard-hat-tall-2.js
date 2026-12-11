// Asset: wizard_hat_tall | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Host-Envelope & 3-Bone Swaying Spire

export const meta = {
    id: 'wizard_hat_tall',
    name: 'Tall Wizard Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'swaying_spire', 'arcane_relics'],
    sceneTags: ['hat', 'wizard', 'mage', 'wearable', 'fantasy', 'headgear'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'astral_indigo', options: ['astral_indigo', 'crimson_pyro', 'emerald_druid'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.16, step: 0.04 },
        crownHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        tipBendAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        hasArcaneRelics: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Astral Archmage', values: { colorway: 'astral_indigo', fitClearance: 1.04, crownHeightRatio: 1.0, tipBendAmount: 0.35, hasArcaneRelics: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Brim', values: { colorway: 'emerald_druid', fitClearance: 0.96, crownHeightRatio: 0.8, tipBendAmount: 0.15, hasArcaneRelics: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sorcerer', values: { colorway: 'crimson_pyro', fitClearance: 1.12, crownHeightRatio: 1.3, tipBendAmount: 0.5, hasArcaneRelics: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Ritual', values: { colorway: 'astral_indigo', fitClearance: 1.04, crownHeightRatio: 1.1, tipBendAmount: 0.75, hasArcaneRelics: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wanderer Felt', values: { colorway: 'emerald_druid', fitClearance: 1.08, crownHeightRatio: 0.9, tipBendAmount: 0.9, hasArcaneRelics: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arcane_spell_tome', 'starlight_mage_staff', 'alchemist_satchel_pack', 'astral_mage_cape'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, registerJoint,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSkinnedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_pyro', 'emerald_druid'], 'astral_indigo');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.16, 1.04);
    const crownHeightRatio = clamp(options.crownHeightRatio, 0.8, 1.3, 1.0);
    const tipBendAmount = clamp(options.tipBendAmount, 0.0, 1.0, 0.35);
    const hasArcaneRelics = options.hasArcaneRelics !== undefined ? Boolean(options.hasArcaneRelics) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crownHeightRatio, tipBendAmount, hasArcaneRelics, nightMode, scale: S });

    const PALETTES = {
        astral_indigo: { felt: '#2B3568', lining: '#1A1E36', band: '#5A3A22', ribbon: '#485BA8', brass: '#D4A24C', parchment: '#EDE0C4', wax: '#C93B4B', core: '#00E5FF' },
        crimson_pyro: { felt: '#8C2B3B', lining: '#2B131A', band: '#4D2D1C', ribbon: '#C93B4B', brass: '#D4A24C', parchment: '#EFE2C8', wax: '#FF9E2C', core: '#FF9E2C' },
        emerald_druid: { felt: '#2E6F40', lining: '#172C1E', band: '#6E4726', ribbon: '#56A846', brass: '#C89B4B', parchment: '#E8DCB8', wax: '#B84A39', core: '#7CFF6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'mage_chibi' });
    const clr = evalWearableClearance('hat', { headH: 0.42, fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const rInnerBase = Math.max(0.185, clr.innerRx || 0.195) * S;
    const rInnerZBase = Math.max(0.195, clr.innerRz || 0.205) * S;
    const crownSplitH = 0.34 * S * crownHeightRatio;
    const spireLenVal = 0.32 * S * crownHeightRatio;

    const L = strictLayout({
        S,
        rInnerX: rInnerBase,
        rInnerZ: rInnerZBase,
        brimAspectZ: rInnerZBase / rInnerBase,
        rBrimX: rInnerBase * 1.92,
        rBrimZ: rInnerZBase * 1.98,
        crownClearY: Math.max(0.16 * S, (clr.crownClearY || 0.16) * S),
        crownSplitY: crownSplitH,
        splitX: 0.024 * S,
        splitZ: -0.032 * S,
        rSplit: 0.108 * S,
        spireLen: spireLenVal,
        bandY: 0.068 * S,
        rBandX: rInnerBase + 0.016 * S,
        rBandZ: rInnerZBase + 0.016 * S,
        rMedallion: 0.032 * S,
        broochX: rInnerBase * 0.72,
        broochY: 0.145 * S * Math.min(1.15, crownHeightRatio),
        broochZ: rInnerZBase * 0.76,
        totalHeight: crownSplitH + spireLenVal * 0.85
    });

    const matFelt = makeMat('mat_hat_felt', 'primary_surface', {
        color: pal.felt, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.55,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.04
    });
    const matLining = makeMat('mat_hat_lining', 'secondary_trim', {
        color: pal.lining, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold', normalScale: 0.35
    });
    const matBand = makeMat('mat_hat_band', 'cloth_accent', {
        color: pal.band, roughness: 0.70, metalness: 0.04, microTexture: true, microKind: 'leather', normalScale: 0.60
    });
    const matRibbon = makeMat('mat_hat_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', normalScale: 0.40
    });
    const matBrass = makeMat('mat_hat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.18
    });
    const matParchment = makeMat('mat_hat_parchment', 'wood_natural', {
        color: pal.parchment, roughness: 0.82, metalness: 0.0
    });
    const matWax = makeMat('mat_hat_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.38, metalness: 0.05
    });
    const matGem = makeMat('mat_hat_gem', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.15,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.5,
        nightUseAccent: true
    });
    const matDecal = makeCanvasDecal('mat_hat_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E2442';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E8BE6B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF2C6';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.64 : r * 0.24;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#7CE8FF';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.34, 0, Math.PI * 2);
        ctx.stroke();
    }, {
        size: 256, clipCircle: true, roughness: 0.40, metalness: 0.18,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_hat_felt) matByName.mat_hat_felt.color.set(p.felt);
        if (matByName.mat_hat_lining) matByName.mat_hat_lining.color.set(p.lining);
        if (matByName.mat_hat_band) matByName.mat_hat_band.color.set(p.band);
        if (matByName.mat_hat_ribbon) matByName.mat_hat_ribbon.color.set(p.ribbon);
        if (matByName.mat_hat_brass) matByName.mat_hat_brass.color.set(p.brass);
        if (matByName.mat_hat_parchment) matByName.mat_hat_parchment.color.set(p.parchment);
        if (matByName.mat_hat_wax) matByName.mat_hat_wax.color.set(p.wax);
        if (matByName.mat_hat_gem) {
            matByName.mat_hat_gem.color.set(p.core);
            setDayEmissive(matByName.mat_hat_gem, p.core, 0.25);
            setNightEmissive(matByName.mat_hat_gem, p.core, 1.5);
        }
        if (matByName.mat_hat_decal) {
            setDayEmissive(matByName.mat_hat_decal, p.core, 0.12);
            setNightEmissive(matByName.mat_hat_decal, p.core, 0.95);
        }
    });

    // 1. Primary Sculpted Double-Walled Brim + Inner Dark Liner
    const brimProfile = [
        [L.rInnerX, -0.014 * S],
        [L.rInnerX + 0.014 * S, -0.020 * S],
        [L.rInnerX + 0.055 * S, -0.010 * S],
        [L.rBrimX * 0.76, -0.022 * S],
        [L.rBrimX * 0.96, -0.010 * S],
        [L.rBrimX, 0.005 * S],
        [L.rBrimX * 0.975, 0.020 * S],
        [L.rBrimX * 0.78, 0.006 * S],
        [L.rInnerX + 0.044 * S, 0.024 * S],
        [L.rInnerX + 0.020 * S, 0.038 * S],
        [L.rInnerX, 0.030 * S],
        [L.rInnerX, -0.014 * S]
    ];
    const brimGeo = makeLatheProfile(brimProfile, 32, [1, 1, L.brimAspectZ], 35);
    const brimMesh = markNamedPart(makeMesh('hat_brim_main', brimGeo, matFelt));
    animGroup.add(brimMesh);

    const linerProfile = [
        [L.rInnerX - 0.001 * S, -0.010 * S],
        [L.rInnerX + 0.008 * S, 0.028 * S],
        [L.rInnerX * 0.88, L.crownClearY * 0.65],
        [L.rInnerX * 0.48, L.crownClearY * 1.02],
        [0, L.crownClearY * 1.08],
        [0, L.crownClearY * 1.02],
        [L.rInnerX * 0.44, L.crownClearY * 0.96],
        [L.rInnerX * 0.82, L.crownClearY * 0.60],
        [L.rInnerX - 0.004 * S, 0.022 * S],
        [L.rInnerX - 0.001 * S, -0.010 * S]
    ];
    const linerMesh = makeMesh('hat_inner_liner', makeLatheProfile(linerProfile, 24, [1, 1, L.brimAspectZ], 35), matLining);
    animGroup.add(linerMesh);

    // Outer Stitched Brim Piping Cord (closed undulating ring)
    const pipingPts = [];
    const pipingSteps = 32;
    for (let i = 0; i < pipingSteps; i++) {
        const a = (i / pipingSteps) * Math.PI * 2;
        const waveY = 0.013 * S + Math.sin(a * 2 + 0.4) * 0.005 * S;
        pipingPts.push([Math.cos(a) * L.rBrimX * 0.992, waveY, Math.sin(a) * L.rBrimZ * 0.992]);
    }
    const brimPiping = makeMesh('hat_brim_piping', makeTaperedTube(pipingPts, 0.0095 * S, 36, 8, { closed: true }), matRibbon);
    animGroup.add(brimPiping);

    // 4 Brass Brim Accent Studs
    const studAngles = [0.62, 2.35, 3.85, 5.45];
    for (const [idx, ang] of studAngles.entries()) {
        const stud = makeMesh(`hat_brim_stud_${idx + 1}`, makeRoundedBox(0.018 * S, 0.010 * S, 0.018 * S, 0.004 * S, 2, 2.4), matBrass);
        stud.position.set(Math.cos(ang) * L.rBrimX * 0.84, 0.012 * S, Math.sin(ang) * L.rBrimZ * 0.84);
        stud.rotation.y = -ang + (rand() - 0.5) * 0.14;
        animGroup.add(stud);
    }

    // 2. Sculpted Lower Crown (makeLoftSurface with organic tilt & crease waist)
    const crownPath = [
        [0, 0.016 * S, 0],
        [0.005 * S, L.crownSplitY * 0.34, -0.006 * S],
        [0.014 * S, L.crownSplitY * 0.68, -0.018 * S],
        [L.splitX, L.crownSplitY, L.splitZ]
    ];
    const crownStations = [
        { t: 0.0, profile: 'circle', scaleX: L.rInnerX + 0.022 * S, scaleY: L.rInnerZ + 0.022 * S },
        { t: 0.34, profile: 'circle', scaleX: L.rInnerX * 0.88, scaleY: L.rInnerZ * 0.86 },
        { t: 0.68, profile: 'circle', scaleX: L.rInnerX * 0.70, scaleY: L.rInnerZ * 0.68 },
        { t: 1.0, profile: 'circle', scaleX: L.rSplit, scaleY: L.rSplit * 0.96 }
    ];
    const crownGeo = makeLoftSurface(crownPath, crownStations, {
        tubularSeg: 18, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const crownLowerMesh = markNamedPart(makeMesh('hat_crown_lower', crownGeo, matFelt));
    animGroup.add(crownLowerMesh);

    // Two Sculpted Cloth Crumple Folds around mid-crown
    const foldConfigs = [
        { name: 'hat_crown_fold_1', y: L.crownSplitY * 0.44, rX: L.rInnerX * 0.84, rZ: L.rInnerZ * 0.82, offX: 0.007 * S, offZ: -0.008 * S, tiltZ: 0.08, tiltX: -0.05 },
        { name: 'hat_crown_fold_2', y: L.crownSplitY * 0.76, rX: L.rInnerX * 0.66, rZ: L.rInnerZ * 0.64, offX: 0.016 * S, offZ: -0.021 * S, tiltZ: -0.09, tiltX: 0.06 }
    ];
    for (const fc of foldConfigs) {
        const pts = [];
        for (let i = 0; i < 20; i++) {
            const a = (i / 20) * Math.PI * 2;
            const dy = Math.sin(a) * fc.rX * fc.tiltZ + Math.cos(a) * fc.rZ * fc.tiltX;
            pts.push([fc.offX + Math.cos(a) * fc.rX, fc.y + dy, fc.offZ + Math.sin(a) * fc.rZ]);
        }
        animGroup.add(makeMesh(fc.name, makeTaperedTube(pts, 0.017 * S, 24, 8, { closed: true }), matFelt));
    }

    // 3. Articulated 3-Bone Swaying Spire Tip (crest_plume_pivot -> plume_1..3_bone)
    const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', animGroup, [L.splitX, L.crownSplitY - 0.018 * S, L.splitZ], {
        role: 'hat_spire_tip', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-28, 32], z: [-28, 28] }
    }));
    const tipBendOffset = makeBoneOffset(
        crestPlumePivot,
        'crest_plume_offset',
        [0.10 + tipBendAmount * 0.36, 0, -0.08 - tipBendAmount * 0.28],
        [0, 0, 0],
        { isPreview: true }
    );
    const spirePts = [
        [0, -0.015 * S, 0],
        [0.016 * S, L.spireLen * 0.32, -0.024 * S],
        [0.048 * S, L.spireLen * 0.68, -0.068 * S],
        [0.092 * S, L.spireLen * 0.94, -0.125 * S]
    ];
    const spireRadii = [L.rSplit * 1.03, L.rSplit * 0.68, L.rSplit * 0.34, 0.014 * S];
    const spireRig = makeSkinnedTube('hat_spire_tip', spirePts, spireRadii, matFelt, {
        boneCount: 3, bonePrefix: 'plume', parent: tipBendOffset, pinRoot: true, tubularSeg: 16, radialSeg: 14
    });
    for (const bone of spireRig.bones) {
        registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-22, 26], z: [-22, 22] } });
    }

    // Brass Tip Cap Finial + Dangling Star Charm on plume_3_bone
    const tipCapProfile = [
        [0, -0.008 * S],
        [0.018 * S, -0.008 * S],
        [0.014 * S, 0.014 * S],
        [0.006 * S, 0.032 * S],
        [0, 0.038 * S]
    ];
    const tipCapMesh = markNamedPart(makeMesh('hat_tip_cap', makeLatheProfile(tipCapProfile, 12, null, 30), matBrass));
    tipCapMesh.position.set(spireRig.tipLocalPos[0], spireRig.tipLocalPos[1], spireRig.tipLocalPos[2]);
    tipCapMesh.rotation.set(-0.55, 0, -0.35);
    spireRig.tipBone.add(tipCapMesh);

    const charmRing = makeMesh('hat_tip_charm_ring', makeTaperedTube([
        [0, 0, 0], [0.008 * S, -0.008 * S, 0], [0, -0.016 * S, 0], [-0.008 * S, -0.008 * S, 0]
    ], 0.003 * S, 12, 6, { closed: true }), matBrass);
    charmRing.position.set(spireRig.tipLocalPos[0] + 0.012 * S, spireRig.tipLocalPos[1] - 0.006 * S, spireRig.tipLocalPos[2] - 0.012 * S);
    spireRig.tipBone.add(charmRing);

    const charmStar = makeMesh('hat_tip_charm_star', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGem, false);
    charmStar.position.set(spireRig.tipLocalPos[0] + 0.012 * S, spireRig.tipLocalPos[1] - 0.032 * S, spireRig.tipLocalPos[2] - 0.012 * S);
    spireRig.tipBone.add(charmStar);

    // 4. Chunky Leather Hatband + Twin Brass Piping + Hero Front Buckle (+Z)
    const bandPts = [];
    const trimTopPts = [];
    const trimBotPts = [];
    for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        const cx = Math.cos(a);
        const sz = Math.sin(a);
        bandPts.push([cx * L.rBandX, L.bandY, sz * L.rBandZ]);
        trimTopPts.push([cx * (L.rBandX - 0.002 * S), L.bandY + 0.026 * S, sz * (L.rBandZ - 0.002 * S)]);
        trimBotPts.push([cx * (L.rBandX + 0.004 * S), L.bandY - 0.026 * S, sz * (L.rBandZ + 0.004 * S)]);
    }
    const bandMesh = markNamedPart(makeMesh('hat_leather_band', makeTaperedTube(bandPts, 0.022 * S, 32, 10, {
        closed: true, profile: 'strap', aspect: 2.3, normalHint: [0, 1, 0]
    }), matBand));
    const trimTopMesh = makeMesh('hat_band_trim_top', makeTaperedTube(trimTopPts, 0.006 * S, 28, 6, { closed: true }), matBrass);
    const trimBotMesh = makeMesh('hat_band_trim_bot', makeTaperedTube(trimBotPts, 0.006 * S, 28, 6, { closed: true }), matBrass);
    animGroup.add(bandMesh, trimTopMesh, trimBotMesh);

    // Hero Front Recessed Brass Buckle (+Z)
    const buckleFrame = markNamedPart(makeMesh(
        'hat_buckle_frame',
        makeRecessedPanel(0.088 * S, 0.072 * S, 0.022 * S, 0.015 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' }),
        matBrass
    ));
    buckleFrame.position.set(0, L.bandY, L.rBandZ + 0.009 * S);
    animGroup.add(buckleFrame);

    const bucklePin = makeMesh('hat_buckle_pin', makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.4), matBrass);
    bucklePin.position.set(-0.010 * S, L.bandY, L.rBandZ + 0.018 * S);
    animGroup.add(bucklePin);

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const rivet = makeMesh(`hat_buckle_rivet_${tag}`, makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4), matBrass);
        rivet.position.set(sgn * 0.062 * S, L.bandY, L.rBandZ + 0.006 * S);
        rivet.rotation.y = sgn * 0.24;
        animGroup.add(rivet);
    }

    // Arcane Sigil Brass Medallion + Circular Canvas Decal (unobstructed front-right upper crown)
    const medProfile = [
        [0, -0.006 * S],
        [L.rMedallion, -0.006 * S],
        [L.rMedallion * 1.04, 0.002 * S],
        [L.rMedallion * 0.96, 0.008 * S],
        [0, 0.008 * S]
    ];
    const medallionGeo = makeLatheProfile(medProfile, 18, null, 30);
    medallionGeo.rotateX(Math.PI * 0.5);
    const medallionMesh = makeMesh('hat_medallion_disc', medallionGeo, matBrass);
    medallionMesh.position.set(-L.rInnerX * 0.46, L.bandY + 0.088 * S, L.rInnerZ * 0.72);
    medallionMesh.rotation.set(-0.24, -0.52, 0.04);
    animGroup.add(medallionMesh);
    mountSurfaceDecal('decal_arcane_sigil', medallionMesh, matDecal, [L.rMedallion * 1.76, L.rMedallion * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Back-3/4 Polish: Rear Brass Knot + Twin Asymmetric Ribbon Tails (-Z)
    const backKnot = markNamedPart(makeMesh('hat_back_knot', makeRoundedBox(0.056 * S, 0.042 * S, 0.026 * S, 0.010 * S, 2, 2.5), matBrass));
    backKnot.position.set(0, L.bandY, -(L.rBandZ + 0.006 * S));
    animGroup.add(backKnot);

    const ribbonTailL = makeMesh('hat_ribbon_tail_l', makeTaperedTube([
        [0.014 * S, L.bandY - 0.006 * S, -(L.rBandZ + 0.008 * S)],
        [0.042 * S, 0.032 * S, -(L.rBandZ + 0.052 * S)],
        [0.072 * S, 0.020 * S, -(L.rBrimZ * 0.86)],
        [0.095 * S, 0.002 * S, -(L.rBrimZ * 1.04)]
    ], [0.018 * S, 0.020 * S, 0.022 * S, 0.012 * S], 14, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }), matRibbon);
    const ribbonTailR = makeMesh('hat_ribbon_tail_r', makeTaperedTube([
        [-0.014 * S, L.bandY - 0.006 * S, -(L.rBandZ + 0.008 * S)],
        [-0.036 * S, 0.034 * S, -(L.rBandZ + 0.048 * S)],
        [-0.058 * S, 0.022 * S, -(L.rBrimZ * 0.78)],
        [-0.074 * S, 0.010 * S, -(L.rBrimZ * 0.94)]
    ], [0.016 * S, 0.018 * S, 0.020 * S, 0.010 * S], 14, 8, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }), matRibbon);
    animGroup.add(ribbonTailL, ribbonTailR);

    // 6. Structure Knob: Asymmetric Arcane Relics (Crescent Astrolabe Gem + Tucked Scroll + Star Studs)
    if (hasArcaneRelics) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.broochX, L.broochY, L.broochZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const gemMesh = makeMesh('hat_arcane_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matGem, false);
        corePivot.add(gemMesh);

        const bezelPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            bezelPts.push([Math.cos(a) * 0.028 * S, Math.sin(a) * 0.028 * S, -0.004 * S]);
        }
        const bezelMesh = makeMesh('hat_gem_bezel', makeTaperedTube(bezelPts, 0.006 * S, 16, 6, { closed: true }), matBrass);
        bezelMesh.position.set(L.broochX, L.broochY, L.broochZ);
        bezelMesh.rotation.set(-0.22, 0.68, 0);
        animGroup.add(bezelMesh);

        const crescentPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -0.65 * Math.PI + (i / 10) * 1.3 * Math.PI;
            crescentPts.push([Math.cos(a) * 0.048 * S, Math.sin(a) * 0.048 * S, 0]);
        }
        const crescentRadii = crescentPts.map((_, i) => {
            const t = i / (crescentPts.length - 1);
            return (0.004 + Math.sin(t * Math.PI) * 0.011) * S;
        });
        const crescentMesh = markNamedPart(makeMesh('hat_crescent_arc', makeTaperedTube(crescentPts, crescentRadii, 14, 8), matBrass));
        crescentMesh.position.set(L.broochX - 0.008 * S, L.broochY, L.broochZ - 0.006 * S);
        crescentMesh.rotation.set(-0.22, 0.68, 0.35);
        animGroup.add(crescentMesh);

        // Tucked Mini Spell Scroll on right (-X) hatband
        const scrollHalfL = 0.068 * S;
        const rScroll = 0.016 * S;
        const scrollProfile = [
            [0, -scrollHalfL],
            [rScroll * 0.92, -scrollHalfL],
            [rScroll, -scrollHalfL * 0.85],
            [rScroll * 0.94, 0],
            [rScroll, scrollHalfL * 0.85],
            [rScroll * 0.92, scrollHalfL],
            [0, scrollHalfL]
        ];
        const scrollMesh = markNamedPart(makeMesh('hat_scroll_tube', makeLatheProfile(scrollProfile, 14, null, 35), matParchment));
        scrollMesh.position.set(-(L.rBandX + 0.006 * S), L.bandY + 0.036 * S, 0.022 * S);
        scrollMesh.rotation.set(0.58, 0.14, 0.28);
        animGroup.add(scrollMesh);

        const scrollTie = makeMesh('hat_scroll_tie', makeRoundedBox(rScroll * 2.25, 0.016 * S, rScroll * 2.25, 0.004 * S, 2, 2.4), matRibbon);
        scrollTie.position.copy(scrollMesh.position);
        scrollTie.rotation.copy(scrollMesh.rotation);
        animGroup.add(scrollTie);

        const waxSeal = makeMesh('hat_scroll_wax_seal', makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.5), matWax);
        waxSeal.position.set(-(L.rBandX + 0.022 * S), L.bandY + 0.036 * S, 0.028 * S);
        waxSeal.rotation.y = -Math.PI * 0.5;
        animGroup.add(waxSeal);

        // 3 Scattered Brass Crown Star Studs (front-left, right-mid, rear-left)
        const starSpots = [
            [0.095 * S, L.crownSplitY * 0.64, 0.105 * S],
            [-0.118 * S, L.crownSplitY * 0.58, -0.052 * S],
            [0.088 * S, L.crownSplitY * 0.82, -0.096 * S]
        ];
        for (const [idx, sp] of starSpots.entries()) {
            const starStud = makeMesh(`hat_star_stud_${idx + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)), matBrass);
            starStud.position.set(sp[0], sp[1], sp[2]);
            starStud.rotation.set(0.3 * idx, 0.8 * idx, 0.4);
            animGroup.add(starStud);
        }
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'hat', hairOcclusion: 'none' });
    addSocket('tip_fx', spireRig.tipBone, spireRig.tipLocalPos, [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addCollider({
        name: 'col_hat_brim', type: 'box', parentNode: animGroup,
        center: [0, 0.008 * S, 0],
        halfExtents: [L.rBrimX, 0.030 * S, L.rBrimZ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_crown', type: 'capsule', parentNode: animGroup,
        center: [L.splitX * 0.8, L.totalHeight * 0.48, L.splitZ * 0.8],
        radius: L.rInnerX * 0.85, height: L.totalHeight * 0.88, axis: 'y',
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}