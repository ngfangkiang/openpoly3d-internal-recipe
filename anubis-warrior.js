// Asset: anubis_warrior | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Egyptian Jackal Deity-Warrior with articulated ears, Nemes/War Crown headgear,
// Usekh armored collar, asymmetric bandolier & relic pouch, glowing Ankh core, and skinned royal cape.

export const meta = {
    id: 'anubis_warrior',
    name: 'Anubis Warrior',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'anubis', 'egyptian', 'warrior', 'paladin', 'jackal', 'vinyl_chibi'],
    region: ['egypt', 'mena'],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_obsidian', options: ['royal_obsidian', 'sun_pharaoh', 'duat_spectral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.06, min: 0.90, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'nemes', options: ['nemes', 'war_crown', 'bare_jackal'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Obsidian',
            values: { colorway: 'royal_obsidian', accentColor: '', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'nemes', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Lean Jackal Scout',
            values: { colorway: 'royal_obsidian', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_jackal', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sun Pharaoh Champion',
            values: { colorway: 'sun_pharaoh', accentColor: '', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'war_crown', nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Duat Spectral Sentinel',
            values: { colorway: 'duat_spectral', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'nemes', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Crown Duelist',
            values: { colorway: 'sun_pharaoh', accentColor: '#FF9E2C', buildWidth: 0.98, pauldronsTier: 1, headgearStyle: 'war_crown', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['egyptian_khopesh_blade', 'golden_ankh_staff', 'scarab_kite_shield', 'sandstone_obelisk_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell,
        mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildHumanoidCape,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_obsidian', 'sun_pharaoh', 'duat_spectral'], 'royal_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.20, 1.06);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['nemes', 'war_crown', 'bare_jackal'], 'nemes');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        royal_obsidian: {
            fur: '#262A34', linen: '#F2E8D5', leather: '#4A3121', gold: '#D4A24C',
            lapis: '#224C8E', cloth: '#9E2A3B', earInner: '#6B3642', gem: '#00E5FF'
        },
        sun_pharaoh: {
            fur: '#2E2A28', linen: '#FFF6E5', leather: '#5E3B22', gold: '#E6B84C',
            lapis: '#1D6B7A', cloth: '#C93B4B', earInner: '#7D3E3E', gem: '#FF9E2C'
        },
        duat_spectral: {
            fur: '#1E2330', linen: '#363E52', leather: '#232836', gold: '#B89B5E',
            lapis: '#263868', cloth: '#2B3554', earInner: '#3E2E54', gem: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.royal_obsidian;
    const gemHex = resolveHex(accentColor, pal.gem);
    const hasCape = pauldronsTier >= 2 && headgearStyle !== 'bare_jackal';

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        rEye: 0.064 * 0.42 * S,
        rCollar: 0.072 * S,
        earH: 0.27 * S,
        earW: 0.082 * S
    });

    const matFur = makeMat('mat_anubis_fur', 'organic_skin', { color: pal.fur, roughness: 0.44, metalness: 0.04, aoBottom: 0.72 });
    const matEarInner = makeMat('mat_anubis_ear_inner', 'organic_skin', { color: pal.earInner, roughness: 0.50, metalness: 0.02 });
    const matNose = makeMat('mat_anubis_nose', 'primary_surface', { color: '#1B1E26', roughness: 0.16, metalness: 0.06 });
    const matLinen = makeMat('mat_anubis_linen', 'cloth_accent', { color: pal.linen, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCloth = makeMat('mat_anubis_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_anubis_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matLapis = makeMat('mat_anubis_lapis', 'stone_mineral', { color: pal.lapis, roughness: 0.34, metalness: 0.08 });
    const matGold = makeMat('mat_anubis_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matGem = makeMat('mat_anubis_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matGem, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    const decalPectoral = makeCanvasDecal('decal_anubis_pectoral', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.lapis, primaryColor: pal.gold, accentColor: gemHex, transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.045;
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, roughness: 0.32, metalness: 0.35, transparent: false });

    const decalBackSolar = makeCanvasDecal('decal_anubis_solar', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.lapis, primaryColor: pal.gold, accentColor: gemHex, transparentBg: false
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.38 });

    const decalTabard = makeCanvasDecal('decal_anubis_tabard', (ctx, w, h) => {
        ctx.fillStyle = pal.linen;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.lapis;
        ctx.fillRect(w * 0.16, h * 0.06, w * 0.68, h * 0.88);
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.14, h * 0.05, w * 0.72, h * 0.90);
        ctx.fillStyle = pal.gold;
        for (let i = 0; i < 4; i++) {
            const cy = h * (0.20 + i * 0.20);
            ctx.beginPath();
            ctx.moveTo(w * 0.5, cy - h * 0.055);
            ctx.lineTo(w * 0.68, cy);
            ctx.lineTo(w * 0.5, cy + h * 0.055);
            ctx.lineTo(w * 0.32, cy);
            ctx.closePath();
            ctx.fill();
        }
    }, { size: 256, roughness: 0.78, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_obsidian;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_anubis_fur) matByName.mat_anubis_fur.color.set(p.fur);
        if (matByName.mat_anubis_ear_inner) matByName.mat_anubis_ear_inner.color.set(p.earInner);
        if (matByName.mat_anubis_linen) matByName.mat_anubis_linen.color.set(p.linen);
        if (matByName.mat_anubis_cloth) matByName.mat_anubis_cloth.color.set(p.cloth);
        if (matByName.mat_anubis_leather) matByName.mat_anubis_leather.color.set(p.leather);
        if (matByName.mat_anubis_lapis) matByName.mat_anubis_lapis.color.set(p.lapis);
        if (matByName.mat_anubis_gold) matByName.mat_anubis_gold.color.set(p.gold);
        if (matByName.mat_anubis_gem) {
            matByName.mat_anubis_gem.color.set(g);
            setDayEmissive(matByName.mat_anubis_gem, g, 0.28);
            setNightEmissive(matByName.mat_anubis_gem, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLinen);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matFur));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.90, { clearance: 0.012 * S, thickness: 0.014 * S, hemFlare: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('anubis_linen_tunic', tunicGeo, matLinen)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S });
    const cuirassMesh = markNamedPart(makeMesh('anubis_usekh_cuirass', cuirassGeo, matGold));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    mountSurfaceDecal('decal_chest_pectoral', cuirassMesh, decalPectoral, [0.16 * S, 0.095 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S], parent: trunk.upperTorsoHost
    });

    const coreFront = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [coreFront[0], trunk.toUpperTorsoY(coreFront[1]), coreFront[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-20, 20] }
    });
    const ankhStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.018 * S, 0.004 * S, 2, 2.4), 0.14);
    const ankhStem = markNamedPart(makeMesh('chest_ankh_core', ankhStemGeo, matGem, false));
    corePivot.add(ankhStem);
    ankhStemGeo.dispose();
    const ankhBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.4), 0.14);
    const ankhBar = makeMesh('chest_ankh_bar', ankhBarGeo, matGold, false);
    ankhBar.position.set(0, 0.012 * S, -0.002 * S);
    corePivot.add(ankhBar);
    ankhBarGeo.dispose();
    const ankhLoopGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 16);
    const ankhLoop = makeMesh('chest_ankh_loop', ankhLoopGeo, matGold, false);
    ankhLoop.position.set(0, 0.044 * S, 0);
    corePivot.add(ankhLoop);
    ankhLoopGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('anubis_royal_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.024 * S, 0.010 * S, 2, 2.5), 0.14);
    const buckleMesh = makeMesh('belt_cartouche_buckle', buckleGeo, matGold);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.038 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_cartouche_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    const tabardGeo = makeCurvedPatch(0.14 * S, 0.28 * S, 0.018 * S, 1.6 / (0.14 * S), 0.35 / (0.28 * S), { oval: 0.18 });
    const tabardMesh = markNamedPart(makeMesh('shendyt_front_tabard', tabardGeo, matLinen));
    tabardMesh.position.set(0, -0.075 * S, pelvisD * 0.5 + 0.016 * S);
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();
    mountSurfaceDecal('decal_shendyt_tabard', tabardMesh, decalTabard, [0.11 * S, 0.22 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.hipsPivot
    });

    const backKiltGeo = makeCurvedPatch(pelvisW * 0.82, 0.24 * S, 0.018 * S, -1.8 / (pelvisW * 0.82), -0.25 / (0.24 * S), { oval: 0.15 });
    const backKilt = makeMesh('shendyt_back_kilt', backKiltGeo, matLinen);
    backKilt.position.set(0, -0.055 * S, -(pelvisD * 0.5 + 0.016 * S));
    trunk.hipsPivot.add(backKilt);
    backKiltGeo.dispose();

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, -0.58, 0.004 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 1.05, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('anubis_bandolier_strap', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.095 * S, 0.078 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_canopic_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.02 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.12;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();
    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.032 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matGold);
    pouchClasp.position.set(pouchPos[0] + 0.024 * S, pouchPos[1] - 0.005 * S, pouchPos[2]);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const backPlatePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, Math.PI, 0.010 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.098 * S, 0], [0.105 * S, 0.012 * S], [0.092 * S, 0.024 * S], [0, 0.024 * S]
    ], 20), 0.14);
    const backPlateMesh = markNamedPart(makeMesh('back_solar_medallion', backPlateGeo, matGold));
    backPlateMesh.rotation.x = -Math.PI * 0.5;
    backPlateMesh.position.set(0, trunk.toUpperTorsoY(backPlatePos[1]), backPlatePos[2] - 0.008 * S);
    trunk.upperTorsoHost.add(backPlateMesh);
    backPlateGeo.dispose();

    mountSurfaceDecal('decal_back_solar', backPlateMesh, decalBackSolar, [0.156 * S, 0.156 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, parent: trunk.upperTorsoHost
    });

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFur);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rCollar * 0.88, -0.022 * S], [L.rCollar * 1.18, -0.014 * S], [L.rCollar * 1.12, 0.014 * S],
        [L.rCollar * 0.90, 0.020 * S], [L.rCollar * 0.84, 0.006 * S], [L.rCollar * 0.88, -0.022 * S]
    ], 20);
    const collarRing = makeMesh('usekh_neck_collar', collarGeo, matGold);
    collarRing.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarRing);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matFur));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const snoutAnchor = evalVinylHeadPoint(L.headH, 0, -14, -0.024 * S);
    const snoutGeo = makeTaperedTube([
        [0, 0, 0],
        [0, -0.012 * S, 0.065 * S],
        [0, -0.020 * S, 0.125 * S],
        [0, -0.016 * S, 0.155 * S]
    ], [0.068 * S, 0.056 * S, 0.044 * S, 0.028 * S], 12, 14, {
        profile: 'round', aspect: 0.82, normalHint: [0, 1, 0], capEnds: true
    });
    const snoutMesh = markNamedPart(makeMesh('anubis_jackal_snout', snoutGeo, matFur));
    snoutMesh.position.set(snoutAnchor[0], L.headH * 0.46 + snoutAnchor[1], snoutAnchor[2]);
    trunk.headPivot.add(snoutMesh);
    snoutGeo.dispose();

    const noseGeo = makeRoundedBox(0.042 * S, 0.032 * S, 0.034 * S, 0.012 * S, 2, 2.5);
    const noseMesh = makeMesh('anubis_jackal_nose', noseGeo, matNose);
    noseMesh.position.set(snoutAnchor[0], L.headH * 0.46 + snoutAnchor[1] - 0.012 * S, snoutAnchor[2] + 0.152 * S);
    trunk.headPivot.add(noseMesh);
    noseGeo.dispose();

    const muzzleBandGeo = makeRoundedBox(0.098 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const muzzleBand = makeMesh('anubis_muzzle_gold_band', muzzleBandGeo, matGold);
    muzzleBand.position.set(snoutAnchor[0], L.headH * 0.46 + snoutAnchor[1] + 0.024 * S, snoutAnchor[2] + 0.088 * S);
    trunk.headPivot.add(muzzleBand);
    muzzleBandGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: L.rEye, irisColor: gemHex, pupilShape: 'slit', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.gold, skinMat: matFur
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22
        });

        const kohlStart = evalVinylHeadPoint(L.headH, sgn * 32, -4, 0.004 * S);
        const kohlEnd = evalVinylHeadPoint(L.headH, sgn * 48, 2, 0.005 * S);
        const kohlGeo = makeTaperedTube([kohlStart, kohlEnd], [0.008 * S, 0.004 * S], 6, 8, { profile: 'd_trim', capEnds: true });
        const kohlWing = makeMesh(`kohl_wing_${tag}`, kohlGeo, matGold, false);
        kohlWing.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(kohlWing);
        kohlGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matFur, nose: matNose, lip: matGold }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'stoic_line'
    });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earAnchor = evalVinylHeadPoint(L.headH, sgn * 34, 62, -0.016 * S);
        const earPivot = mountPivotAtLocal(`ear_${tag}_pivot`, trunk.headPivot, [earAnchor[0], L.headH * 0.46 + earAnchor[1], earAnchor[2]], {
            role: 'ear_sway', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 24], z: [-18, 18] }
        });

        const earPts = [
            [-L.earW * 0.50, 0],
            [L.earW * 0.50, 0],
            [L.earW * 0.42, L.earH * 0.52],
            [L.earW * 0.14, L.earH * 0.96],
            [0, L.earH],
            [-L.earW * 0.14, L.earH * 0.96],
            [-L.earW * 0.42, L.earH * 0.52]
        ];
        const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.036 * S, 0.009 * S, { bevelSegments: 2 }), 0.10);
        const earMesh = markNamedPart(makeMesh(`jackal_ear_${tag}`, earGeo, matFur));
        earMesh.rotation.set(-0.08, sgn * 0.22, -sgn * 0.14);
        earPivot.add(earMesh);
        earGeo.dispose();

        const innerPts = [
            [-L.earW * 0.26, 0.02 * S],
            [L.earW * 0.26, 0.02 * S],
            [L.earW * 0.20, L.earH * 0.48],
            [0, L.earH * 0.80],
            [-L.earW * 0.20, L.earH * 0.48]
        ];
        const innerGeo = makeBeveledExtrude(innerPts, 0.014 * S, 0.004 * S, { bevelSegments: 2 });
        const innerMesh = makeMesh(`jackal_ear_inner_${tag}`, innerGeo, matEarInner);
        innerMesh.position.set(0, 0, 0.018 * S);
        innerMesh.rotation.copy(earMesh.rotation);
        earPivot.add(innerMesh);
        innerGeo.dispose();

        if (sgn > 0) {
            for (const [idx, yFrac] of [0.34, 0.54].entries()) {
                const cuffGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 16);
                const cuffMesh = makeMesh(`ear_gold_cuff_l_${idx + 1}`, cuffGeo, matGold);
                cuffMesh.position.set(L.earW * 0.34, L.earH * yFrac, 0.006 * S);
                cuffMesh.rotation.set(Math.PI * 0.45, 0.25, 0);
                earPivot.add(cuffMesh);
                cuffGeo.dispose();
            }
        }
    }

    if (headgearStyle === 'nemes') {
        const helmCfg = {
            style: 'dome_helm', expand: 1.07, crownExpand: 1.08, sideExpand: 1.12, backExpand: 1.10,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 32, faceBotElevDeg: -38
        };
        const nemesCapGeo = makeHelmetShell(L.headH, helmCfg);
        const nemesCap = markNamedPart(makeMesh('nemes_crown_cap', nemesCapGeo, matLapis));
        nemesCap.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(nemesCap);
        nemesCapGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lappetGeo = makeTaperedTube([
                [sgn * L.headRx * 0.96, 0.04 * S, 0.02 * S],
                [sgn * L.headRx * 1.12, -0.08 * S, 0.04 * S],
                [sgn * L.headRx * 0.94, -0.22 * S, 0.07 * S],
                [sgn * L.headRx * 0.78, -0.32 * S, 0.09 * S]
            ], [0.056 * S, 0.064 * S, 0.050 * S, 0.032 * S], 12, 10, {
                profile: 'strap', aspect: 0.38, widthHint: [sgn, 0, 0.35], capEnds: true
            });
            const lappet = markNamedPart(makeMesh(`nemes_lappet_${tag}`, lappetGeo, matGold));
            lappet.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(lappet);
            lappetGeo.dispose();
        }

        const queueGeo = makeTaperedTube([
            [0, -0.02 * S, -L.headRz * 1.04],
            [0, -0.14 * S, -L.headRz * 1.16],
            [0, -0.28 * S, -L.headRz * 1.08]
        ], [0.038 * S, 0.030 * S, 0.018 * S], 10, 10, { profile: 'round', capEnds: true });
        const queueMesh = makeMesh('nemes_back_queue', queueGeo, matGold);
        queueMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(queueMesh);
        queueGeo.dispose();
    } else if (headgearStyle === 'war_crown') {
        const crownRingGeo = new THREE.TorusGeometry(L.headRx * 1.04, 0.018 * S, 10, 24);
        const crownRing = markNamedPart(makeMesh('war_crown_diadem', crownRingGeo, matGold));
        crownRing.rotation.x = Math.PI * 0.5;
        crownRing.position.set(0, L.headH * 0.46 + L.headH * 0.20, 0);
        trunk.headPivot.add(crownRing);
        crownRingGeo.dispose();

        const discAnchor = evalVinylHeadPoint(L.headH, 0, 74, 0.032 * S);
        const solarDiscGeo = makeLatheProfile([
            [0, -0.014 * S], [0.062 * S, -0.014 * S], [0.068 * S, 0], [0.062 * S, 0.014 * S], [0, 0.014 * S]
        ], 18);
        const solarDisc = markNamedPart(makeMesh('war_crown_solar_disc', solarDiscGeo, matGem, false));
        solarDisc.rotation.x = Math.PI * 0.5;
        solarDisc.position.set(discAnchor[0], L.headH * 0.46 + discAnchor[1] + 0.05 * S, discAnchor[2]);
        trunk.headPivot.add(solarDisc);
        solarDiscGeo.dispose();

        for (const sgn of [-1, 1]) {
            const hornGeo = makeTaperedTube([
                [sgn * 0.03 * S, 0, 0],
                [sgn * 0.09 * S, 0.04 * S, 0.01 * S],
                [sgn * 0.075 * S, 0.13 * S, 0]
            ], [0.014 * S, 0.011 * S, 0.005 * S], 10, 8, { profile: 'round', capEnds: true });
            const horn = makeMesh(`war_crown_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matGold);
            horn.position.set(discAnchor[0], L.headH * 0.46 + discAnchor[1], discAnchor[2]);
            trunk.headPivot.add(horn);
            hornGeo.dispose();
        }
    } else {
        const circletGeo = new THREE.TorusGeometry(L.headRx * 1.02, 0.011 * S, 8, 24);
        const circlet = markNamedPart(makeMesh('jackal_brow_circlet', circletGeo, matGold));
        circlet.rotation.x = Math.PI * 0.5;
        circlet.position.set(0, L.headH * 0.46 + L.headH * 0.18, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();
    }

    const uraeusAnchor = evalVinylHeadPoint(L.headH, 0, 44, 0.012 * S);
    const uraeusGeo = makeTaperedTube([
        [0, -0.018 * S, -0.006 * S],
        [0, 0.018 * S, 0.018 * S],
        [0, 0.056 * S, 0.022 * S],
        [0, 0.072 * S, 0.036 * S]
    ], [0.014 * S, 0.020 * S, 0.018 * S, 0.008 * S], 10, 8, { profile: 'd_trim', aspect: 0.72, capEnds: true });
    const uraeusMesh = markNamedPart(makeMesh('brow_uraeus_cobra', uraeusGeo, matGold));
    uraeusMesh.position.set(uraeusAnchor[0], L.headH * 0.46 + uraeusAnchor[1], uraeusAnchor[2]);
    trunk.headPivot.add(uraeusMesh);
    uraeusGeo.dispose();

    const uraeusGemGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const uraeusGem = makeMesh('brow_uraeus_gem', uraeusGemGeo, matGem, false);
    uraeusGem.position.set(uraeusAnchor[0], L.headH * 0.46 + uraeusAnchor[1] + 0.024 * S, uraeusAnchor[2] + 0.026 * S);
    trunk.headPivot.add(uraeusGem);
    uraeusGemGeo.dispose();

    const legLimitsScale = roleProfile.limitsScale ?? 0.75;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matFur, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const armletGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.42, yEndFrac: 0.72,
            clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`gold_armlet_${side}`, armletGeo, matGold));
        armletGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`egyptian_bracer_${side}`, bracerGeo, matGold)));
        bracerGeo.dispose();

        const bracerInlayGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.36, yEndFrac: 0.64,
            clearance: 0.020 * S, flareTop: 0.004 * S, flareBot: 0.004 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_lapis_band_${side}`, bracerInlayGeo, matLapis));
        bracerInlayGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFur, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.038 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.13 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.145 * S, 0.022 * S, 2.6 / pW, 1.4 / (0.145 * S), { oval: 0.68 }), 0.14);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matGold));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrimGeo = makeCurvedPatch(pW * 0.72, 0.105 * S, 0.012 * S, 2.6 / (pW * 0.72), 1.4 / (0.105 * S), { oval: 0.65 });
            const pTrim = makeMesh(`pauldron_lapis_${side}`, pTrimGeo, matLapis);
            pTrim.rotation.copy(pMesh.rotation);
            pTrim.position.set(sgn * (pW * 0.36), 0.032 * S, 0);
            pPivot.add(pTrim);
            pTrimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finPts = [[0, 0], [0.065 * S, 0.012 * S], [0.052 * S, 0.068 * S], [0.008 * S, 0.048 * S]];
                const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.014 * S, 0.004 * S, { bevelSegments: 2 }), 0.14);
                const finMesh = makeMesh(`pauldron_crest_${side}`, finGeo, matGold);
                finMesh.position.set(sgn * 0.035 * S, 0.036 * S, 0);
                finMesh.rotation.y = sgn > 0 ? 0 : Math.PI;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matFur, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-36 * legLimitsScale), Math.round(36 * legLimitsScale)], z: [-20, 20] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.72,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(markNamedPart(makeMesh(`shin_greave_${side}`, greaveGeo, matGold)));
        greaveGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.066 * S, 0.028 * S, 0.012 * S, 2, 2.4), 0.12);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matGold);
        kneeMesh.position.set(0, -0.025 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matNose, hardware: matGold
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    if (hasCape) {
        buildHumanoidCape(torsoSpec, trunk, matCloth, {
            scale: S, style: 'full_cape', length: 0.64 * S, flareZ: -0.10 * S, claspMat: matGold
        });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.56, 0.02 * S, -0.02 * S], [0.25, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_anubis_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}