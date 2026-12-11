// Asset: dwarf_knight | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Dwarf Veteran Paladin / Heavy Knight | Vinyl Chibi Hybrid-Skinned Biped
// Hardware: 11/15-Bone Trunk + Pauldron/Visor Pivots + Twin Skinned Beard Braids

export const meta = {
    id: 'dwarf_knight',
    name: 'Dwarf Knight',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.52,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'dwarf', 'knight', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'iron_clan',
            options: ['iron_clan', 'royal_gold', 'obsidian_rune']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.22, min: 1.08, max: 1.34, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: {
            type: 'select',
            group: 'structure',
            default: 'horned_helm',
            options: ['horned_helm', 'open_helm', 'bare_head']
        },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Iron Clan Knight',
            values: {
                colorway: 'iron_clan',
                accentColor: '',
                buildWidth: 1.22,
                pauldronsTier: 2,
                headgearStyle: 'horned_helm',
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Squire Barehead',
            values: {
                colorway: 'iron_clan',
                accentColor: '',
                buildWidth: 1.08,
                pauldronsTier: 1,
                headgearStyle: 'bare_head',
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'King Guard Titan',
            values: {
                colorway: 'royal_gold',
                accentColor: '',
                buildWidth: 1.34,
                pauldronsTier: 3,
                headgearStyle: 'horned_helm',
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Runeforged Night',
            values: {
                colorway: 'obsidian_rune',
                accentColor: '#00E5FF',
                buildWidth: 1.22,
                pauldronsTier: 3,
                headgearStyle: 'horned_helm',
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Open Helm Captain',
            values: {
                colorway: 'royal_gold',
                accentColor: '#FF9E2C',
                buildWidth: 1.16,
                pauldronsTier: 2,
                headgearStyle: 'open_helm',
                nightMode: false,
                scale: 0.95
            }
        }
    },
    relatedAssets: ['dwarven_runic_warhammer', 'clan_heater_shield', 'dwarven_forge_anvil', 'mountain_bastion_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeBonePivot, makeOffsetGroup, makeHelmetShell, makeHelmetVisor,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeSkinnedTube, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_clan', 'royal_gold', 'obsidian_rune'], 'iron_clan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 1.08, 1.34, 1.22);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['horned_helm', 'open_helm', 'bare_head'], 'horned_helm');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        iron_clan: {
            steel: '#9BA6B4',
            brass: '#D4A24C',
            tunic: '#8F2D38',
            leather: '#5A3A22',
            darkIron: '#3A414A',
            skin: '#F0BC9C',
            beard: '#9B4824',
            horn: '#E8DEC8',
            rune: '#FF9E2C'
        },
        royal_gold: {
            steel: '#C4CCD6',
            brass: '#E2B44F',
            tunic: '#2759A8',
            leather: '#663E24',
            darkIron: '#373E49',
            skin: '#F4C6A8',
            beard: '#C4682E',
            horn: '#EFE6D2',
            rune: '#00E5FF'
        },
        obsidian_rune: {
            steel: '#444C59',
            brass: '#C4924A',
            tunic: '#4F2848',
            leather: '#3B2820',
            darkIron: '#262B34',
            skin: '#E6B496',
            beard: '#3A3230',
            horn: '#D4CCB8',
            rune: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.iron_clan;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.224 * S,
        headRz: 0.208 * S,
        torsoH: 0.43 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.265 * S,
        hipY: 0.59 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.44 * S,
        shoulderLocalY: 0.365 * S,
        shoulderHalfW: 0.205 * S * buildWidth,
        upperArmLen: 0.205 * S,
        lowerArmLen: 0.195 * S,
        hipSpreadX: 0.102 * S * buildWidth,
        upperLegLen: 0.275 * S,
        lowerLegLen: 0.275 * S,
        soleH: 0.048 * S,
        buildWidth,
        pauldronsTier
    });

    const matSkin = makeMat('mat_char_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matSteel = makeMat('mat_char_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.9,
        hdrClearcoat: 0.28,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_char_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        hdrClearcoat: 0.35
    });
    const matDarkIron = makeMat('mat_char_dark_iron', 'metal_hardware', {
        color: pal.darkIron,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matTunic = makeMat('mat_char_tunic', 'cloth_accent', {
        color: pal.tunic,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matBeard = makeMat('mat_char_beard', 'primary_surface', {
        color: pal.beard,
        roughness: 0.54,
        metalness: 0.04,
        aoBottom: 0.72
    });
    const matHorn = makeMat('mat_char_horn', 'secondary_trim', {
        color: pal.horn,
        roughness: 0.48,
        metalness: 0.04,
        microKind: 'horn_bone'
    });
    const matBlush = makeMat('mat_char_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.5, metalness: 0.0 });
    const matRune = makeMat('mat_char_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalClanCrest = makeCanvasDecal('decal_clan_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = pal.darkIron;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.58);
        ctx.lineTo(cx + rad * 0.34, cy - rad * 0.12);
        ctx.lineTo(cx + rad * 0.16, cy + rad * 0.52);
        ctx.lineTo(cx - rad * 0.16, cy + rad * 0.52);
        ctx.lineTo(cx - rad * 0.34, cy - rad * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.42);
        ctx.lineTo(cx, cy + rad * 0.4);
        ctx.moveTo(cx - rad * 0.2, cy - rad * 0.12);
        ctx.lineTo(cx + rad * 0.2, cy - rad * 0.12);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.3,
        metalness: 0.28,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_clan;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_char_steel) matByName.mat_char_steel.color.set(p.steel);
        if (matByName.mat_char_brass) matByName.mat_char_brass.color.set(p.brass);
        if (matByName.mat_char_tunic) matByName.mat_char_tunic.color.set(p.tunic);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_dark_iron) matByName.mat_char_dark_iron.color.set(p.darkIron);
        if (matByName.mat_char_beard) matByName.mat_char_beard.color.set(p.beard);
        if (matByName.mat_char_horn) matByName.mat_char_horn.color.set(p.horn);
        if (matByName.mat_char_rune) {
            matByName.mat_char_rune.color.set(g);
            setDayEmissive(matByName.mat_char_rune, g, 0.22);
            setNightEmissive(matByName.mat_char_rune, g, 1.45);
        }
        if (matByName.decal_clan_crest) {
            setDayEmissive(matByName.decal_clan_crest, g, 0.12);
            setNightEmissive(matByName.decal_clan_crest, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Pelvis, Torso & Layered Plate Cuirass ----
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5,
        waistTuck: 0.9,
        hipFlare: 1.06
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.22 * S), 0.044 * S, 2, 2.35, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkIron);
    pelvisWrap.position.set(0, 0.032 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matDarkIron));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.012 * S,
        thickness: 0.014 * S,
        hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.42, L.torsoH * 0.93, {
            isArmorPlate: true,
            clearance: 0.01 * S,
            thickness: 0.02 * S
        }),
        0.12
    );
    const cuirassMesh = markNamedPart(makeMesh('char_cuirass', cuirassGeo, matSteel));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    // Brass chest trim collar & central runic chest medallion (unobstructed lower-chest front)
    const chestMedPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, 0, 0.008 * S);
    const chestMedGeo = makeLatheProfile(
        [[0, -0.012 * S], [0.052 * S, -0.012 * S], [0.056 * S, 0], [0.048 * S, 0.012 * S], [0, 0.012 * S]],
        16
    );
    const chestMed = makeMesh('chest_medallion_frame', chestMedGeo, matBrass);
    chestMed.rotation.x = Math.PI * 0.5;
    chestMed.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2]);
    trunk.upperTorsoHost.add(chestMed);
    chestMedGeo.dispose();

    const chestRuneGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const chestRune = makeMesh('chest_rune_core', chestRuneGeo, matRune, false);
    chestRune.position.set(chestMedPos[0], trunk.toUpperTorsoY(chestMedPos[1]), chestMedPos[2] + 0.012 * S);
    trunk.upperTorsoHost.add(chestRune);
    chestRuneGeo.dispose();

    // Heavy dwarven war-belt + chunky runic buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.145 * S, {
        overOuterGarment: true,
        thickness: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.026 * S, 0.01 * S, 2, 2.4), 0.12);
    const buckleFrame = makeMesh('belt_buckle_frame', buckleFrameGeo, matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    buckleFrameGeo.dispose();

    const buckleGemGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.014 * S, 0.006 * S, 2, 2.4);
    const buckleGem = makeMesh('belt_buckle_gem', buckleGemGeo, matRune, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.014 * S);
    trunk.torsoPivot.add(buckleGem);
    buckleGemGeo.dispose();

    // Asymmetric diagonal leather bandolier strap + single right-hip dwarven pouch
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.92, 0.01 * S],
        [-L.torsoW * 0.44, 0.1 * S, 0.01 * S],
        { inBackMountSpace: false, clearance: 0.026 * S, strapWidth: 0.044 * S, strapThick: 0.011 * S }
    );
    trunk.torsoPivot.add(makeMesh('asymm_bandolier_strap', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -Math.PI * 0.55, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.065 * S, 0.095 * S, 0.088 * S, 0.016 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_pouch_r', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], 0.04 * S, pouchPos[2]);
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.028 * S, 0.004 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] - 0.034 * S, 0.042 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    // Armored hip tassets (front & sides) on hipsPivot
    const frontTassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.14 * S, 0.14 * S, 0.018 * S, 1.4 / S, 0.4 / S, { oval: 0.4 }), 0.12);
    const frontTasset = makeMesh('tasset_front', frontTassetGeo, matTunic);
    frontTasset.position.set(0, -0.025 * S, hipSlice.rz + 0.028 * S);
    frontTasset.rotation.x = -0.14;
    trunk.hipsPivot.add(frontTasset);
    frontTassetGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.125 * S, 0.135 * S, 0.018 * S, 1.8 / S, 0.6 / S, { oval: 0.55 }), 0.12);
        const tMesh = makeMesh(`tasset_${side}`, tGeo, matSteel);
        tMesh.position.set(sgn * (hipSlice.rx + 0.024 * S), -0.02 * S, 0.01 * S);
        tMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.18);
        trunk.hipsPivot.add(tMesh);
        tGeo.dispose();
    }

    // ---- Dedicated Back-View Focal Anchor (Dwarven Back-Plate, Brass Spine Ribs & Clan Shield Crest) ----
    const backSlice = torsoSpec.evalOuterAtY(L.torsoH * 0.68, 0.008 * S);
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * buildWidth, 0.23 * S, 0.056 * S, 0.018 * S, 2, 2.35, 0.92), 0.12);
    const backPlate = markNamedPart(makeMesh('dwarven_back_plate', backPlateGeo, matSteel));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.016 * S));
    trunk.upperTorsoHost.add(backPlate);
    backPlateGeo.dispose();

    mountSurfaceDecal('decal_back_crest', backPlate, decalClanCrest, [0.13 * S, 0.13 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.005,
        conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const ribGeo = makeRoundedBox(0.024 * S, 0.21 * S, 0.024 * S, 0.006 * S, 2, 2.4);
        const rib = makeMesh(`back_brass_rib_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBrass);
        rib.position.set(sgn * 0.086 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.036 * S));
        trunk.upperTorsoHost.add(rib);
        ribGeo.dispose();
    }

    // Rolled wool cloak/bedroll strapped cleanly below the back plate
    const bedrollGeo = makeLatheProfile(
        [
            [0, -0.145 * S], [0.038 * S, -0.145 * S], [0.044 * S, -0.12 * S],
            [0.046 * S, 0], [0.044 * S, 0.12 * S], [0.038 * S, 0.145 * S], [0, 0.145 * S]
        ],
        14
    );
    const bedroll = makeMesh('back_travel_roll', bedrollGeo, matTunic);
    bedroll.rotation.z = Math.PI * 0.5;
    bedroll.position.set(0, 0.105 * S, -(hipSlice.rz + 0.048 * S));
    trunk.torsoPivot.add(bedroll);
    bedrollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const strapGeo = new THREE.TorusGeometry(0.048 * S, 0.007 * S, 8, 16);
        const strap = makeMesh(`roll_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather, false);
        strap.rotation.y = Math.PI * 0.5;
        strap.position.set(sgn * 0.075 * S, 0.105 * S, -(hipSlice.rz + 0.048 * S));
        trunk.torsoPivot.add(strap);
        strapGeo.dispose();
    }

    // ---- Neck Bridge & Armored Gorget Collar ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.062 * S, 0.07 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const gorgetGeo = makeLatheProfile(
        [
            [0.064 * S, 0], [0.112 * S, 0.008 * S], [0.118 * S, 0.028 * S],
            [0.098 * S, 0.052 * S], [0.076 * S, 0.052 * S], [0.064 * S, 0.022 * S]
        ],
        18
    );
    const gorget = makeMesh('neck_gorget', gorgetGeo, matBrass);
    gorget.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.024 * S), 0);
    trunk.upperTorsoHost.add(gorget);
    gorgetGeo.dispose();

    // ---- Head, Expressive Veteran Face, Mustache & Skinned Braided Beard ----
    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: runeHex,
            highlightStyle: 'single',
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });

        const blushGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        blushGeo.scale(1.35, 0.72, 0.38);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 31,
            elevationDeg: -14,
            normalOffset: -0.002 * S
        });
        blushGeo.dispose();

        const browPt = evalVinylHeadPoint(L.headH, sgn * 21, 9, 0.012 * S);
        const browGeo = makeRoundedBox(0.062 * S, 0.022 * S, 0.02 * S, 0.008 * S, 2, 2.3);
        const brow = makeMesh(`brow_${sgn > 0 ? 'l' : 'r'}`, browGeo, matBeard);
        brow.position.set(browPt[0], headCenterY + browPt[1], browPt[2]);
        brow.rotation.set(0, sgn * 0.28, -sgn * 0.14);
        trunk.headPivot.add(brow);
        browGeo.dispose();
    }

    // Lush sculpted dwarf beard mass + swept mustache
    const beardMainGeo = makeRoundedBox(0.24 * S, 0.19 * S, 0.15 * S, 0.056 * S, 2, 2.35, 0.84);
    const beardMain = markNamedPart(makeMesh('dwarf_beard_main', beardMainGeo, matBeard));
    beardMain.position.set(0, headCenterY - 0.165 * S, 0.118 * S);
    trunk.headPivot.add(beardMain);
    beardMainGeo.dispose();

    for (const sgn of [-1, 1]) {
        const mustGeo = makeTaperedTube(
            [
                [0, headCenterY - 0.072 * S, 0.185 * S],
                [sgn * 0.058 * S, headCenterY - 0.076 * S, 0.182 * S],
                [sgn * 0.118 * S, headCenterY - 0.098 * S, 0.142 * S],
                [sgn * 0.132 * S, headCenterY - 0.132 * S, 0.105 * S]
            ],
            [0.022 * S, 0.026 * S, 0.021 * S, 0.011 * S],
            12,
            10,
            { profile: 'round' }
        );
        trunk.headPivot.add(makeMesh(`mustache_${sgn > 0 ? 'l' : 'r'}`, mustGeo, matBeard));
        mustGeo.dispose();

        // Twin skinned beard braids descending cleanly in front of chest armor
        const braidPivot = makeBonePivot(
            `braid_${sgn > 0 ? 'l' : 'r'}_pivot`,
            trunk.headPivot,
            [sgn * 0.068 * S, headCenterY - 0.215 * S, 0.162 * S],
            { role: 'hair_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 28], z: [-22, 22] } }
        );
        const braidRig = makeSkinnedTube(
            `beard_braid_${sgn > 0 ? 'l' : 'r'}`,
            [
                [0, 0.01 * S, 0],
                [sgn * 0.012 * S, -0.07 * S, 0.014 * S],
                [sgn * 0.016 * S, -0.145 * S, 0.018 * S],
                [sgn * 0.008 * S, -0.215 * S, 0.012 * S]
            ],
            [0.03 * S, 0.027 * S, 0.023 * S, 0.015 * S],
            matBeard,
            { boneCount: 2, bonePrefix: `braid_${sgn > 0 ? 'l' : 'r'}`, parent: braidPivot, pinRoot: true }
        );
        const claspGeo = makeLatheProfile(
            [[0.014 * S, -0.016 * S], [0.024 * S, -0.014 * S], [0.026 * S, 0], [0.024 * S, 0.014 * S], [0.014 * S, 0.016 * S]],
            12
        );
        const clasp = makeMesh(`braid_clasp_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
        clasp.position.set(braidRig.tipLocalPos[0], braidRig.tipLocalPos[1] + 0.024 * S, braidRig.tipLocalPos[2]);
        braidRig.tipBone.add(clasp);
        claspGeo.dispose();
    }

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin },
        {
            headH: L.headH,
            noseStyle: roleProfile.noseStyle,
            mouthStyle: roleProfile.mouthStyle,
            extraFeatureMeshes: [{ mesh: beardMain, partRole: 'beard' }]
        }
    );

    // ---- Headgear Variants (horned_helm | open_helm | bare_head) ----
    if (headgearStyle === 'horned_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matBeard, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm',
            expand: 1.09,
            crownExpand: 1.12,
            sideExpand: 1.09,
            backExpand: 1.09,
            wallThick: 0.018 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 18,
            faceBotElevDeg: -34,
            browPeak: 0.016 * S,
            crownRidge: 0.018 * S,
            chinGuard: false
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.14);
        const helmMesh = markNamedPart(makeMesh('dwarf_horned_helm', helmGeo, matSteel));
        helmMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        // Hinged combat brow visor mounted cleanly via visor_pivot + visor_offset
        const visorPivotLocal = [0, headCenterY + 0.045 * S, 0.02 * S];
        const visorPivot = makeBonePivot('visor_pivot', trunk.headPivot, visorPivotLocal, {
            role: 'visor_hinge',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-48, 8] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.26, 0, 0] });
        const visorGeo = bakeConvexEdgeHighlight(
            makeHelmetVisor(L.headH, {
                ...helmCfg,
                visorStyle: 'combat_goggle',
                pivotOrigin: [0, 0.045 * S, 0.02 * S]
            }),
            0.12
        );
        visorOffset.add(makeMesh('helm_visor_plate', visorGeo, matBrass));
        visorGeo.dispose();

        // Glowing runic brow gem
        const browGemPt = evalVinylHeadPoint(L.headH, 0, 26, 0.036 * S);
        const browGemGeo = makeRoundedBox(0.03 * S, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const browGem = makeMesh('helm_brow_rune', browGemGeo, matRune, false);
        browGem.position.set(browGemPt[0], headCenterY + browGemPt[1], browGemPt[2]);
        trunk.headPivot.add(browGem);
        browGemGeo.dispose();

        // Twin curved dwarven helmet horns with brass base ferrules
        for (const sgn of [-1, 1]) {
            const hBase = evalVinylHeadPoint(L.headH, sgn * 84, 24, 0.018 * S);
            const hornGeo = makeTaperedTube(
                [
                    [hBase[0] - sgn * 0.012 * S, headCenterY + hBase[1], hBase[2]],
                    [hBase[0] + sgn * 0.072 * S, headCenterY + hBase[1] + 0.02 * S, hBase[2] + 0.022 * S],
                    [hBase[0] + sgn * 0.124 * S, headCenterY + hBase[1] + 0.088 * S, hBase[2] + 0.048 * S],
                    [hBase[0] + sgn * 0.106 * S, headCenterY + hBase[1] + 0.162 * S, hBase[2] + 0.056 * S]
                ],
                [0.032 * S, 0.026 * S, 0.017 * S, 0.006 * S],
                14,
                10,
                { profile: 'round' }
            );
            trunk.headPivot.add(markNamedPart(makeMesh(`helm_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matHorn)));
            hornGeo.dispose();

            const ringGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 8, 14);
            const ring = makeMesh(`helm_horn_ferrule_${sgn > 0 ? 'l' : 'r'}`, ringGeo, matBrass, false);
            ring.position.set(hBase[0] + sgn * 0.006 * S, headCenterY + hBase[1] + 0.004 * S, hBase[2] + 0.004 * S);
            ring.rotation.set(0, Math.PI * 0.5, sgn * 0.25);
            trunk.headPivot.add(ring);
            ringGeo.dispose();
        }
    } else if (headgearStyle === 'open_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matBeard, { underHelmet: true });
        hairUnder.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hairUnder.group);

        const openCfg = {
            style: 'dome_helm',
            expand: 1.09,
            crownExpand: 1.12,
            wallThick: 0.017 * S,
            brimWidth: 0.026 * S,
            crownRidge: 0.022 * S
        };
        const openGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, openCfg), 0.14);
        const openMesh = markNamedPart(makeMesh('dwarf_open_helm', openGeo, matSteel));
        openMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(openMesh);
        openGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 32, 0.036 * S);
        const crestGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const crest = makeMesh('helm_open_rune', crestGeo, matRune, false);
        crest.position.set(crestPt[0], headCenterY + crestPt[1], crestPt[2]);
        trunk.headPivot.add(crest);
        crestGeo.dispose();
    } else {
        const bareHair = buildStylizedHairstyle(L.headH, 'knight_parted', matBeard, { hasAhoge: false });
        bareHair.group.position.set(0, headCenterY, 0);
        trunk.headPivot.add(bareHair.group);

        const circletGeo = new THREE.TorusGeometry(L.headRx * 0.99, 0.011 * S, 8, 24);
        const circlet = makeMesh('dwarf_brass_circlet', circletGeo, matBrass);
        circlet.rotation.x = Math.PI * 0.5;
        circlet.position.set(0, headCenterY + L.headH * 0.22, 0);
        trunk.headPivot.add(circlet);
        circletGeo.dispose();
    }

    // ---- Arms, Layered Pauldrons, Vambraces & Armored Gauntlet Mittens ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matTunic, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.066 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const rerebraceGeo = makeConformedLimbCuff(arm, {
            segment: 'upper',
            yStartFrac: 0.16,
            yEndFrac: 0.76,
            clearance: 0.014 * S,
            flareTop: 0.008 * S,
            flareBot: 0.006 * S
        });
        arm.upperAttachFrame.add(makeMesh(`rerebrace_${side}`, rerebraceGeo, matSteel));
        rerebraceGeo.dispose();

        const vambraceGeo = makeConformedLimbCuff(arm, {
            segment: 'lower',
            yStartFrac: 0.12,
            yEndFrac: 0.88,
            clearance: 0.015 * S,
            flareTop: 0.012 * S,
            flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`vambrace_${side}`, vambraceGeo, matSteel));
        vambraceGeo.dispose();

        const elbowCopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.018 * S, 2, 2.3), 0.12);
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowCopGeo, matBrass);
        elbowCop.position.set(sgn * 0.012 * S, 0, -0.022 * S);
        arm.lowerAttachFrame.add(elbowCop);
        elbowCopGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matDarkIron, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Pauldrons scaled by pauldronsTier (1: compact cap, 2: articulated dual-tier, 3: royal flanged tier)
        if (pauldronsTier === 1) {
            const capGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.12 * S, 0.018 * S, 2.6 / S, 1.4 / S, { oval: 0.72 }), 0.12);
            const cap = makeMesh(`pauldron_cap_${side}`, capGeo, matSteel);
            cap.position.set(sgn * (L.shoulderHalfW + 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            cap.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            trunk.upperTorsoHost.add(cap);
            capGeo.dispose();
        } else {
            const pPivot = makeBonePivot(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge',
                    kind: 'skinned_bone',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.135 * S * (0.9 + pauldronsTier * 0.1);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.145 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.36), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.132 * S, 0.008 * S, 2, 2.3), 0.12);
            const rim = makeMesh(`pauldron_trim_${side}`, rimGeo, matBrass);
            rim.position.set(sgn * (pW * 0.56), 0.004 * S, 0);
            rim.rotation.z = -sgn * 0.42;
            pPivot.add(rim);
            rimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.125 * S, 0.007 * S, 2, 2.3), 0.14);
                const fin = makeMesh(`pauldron_crest_${side}`, finGeo, matBrass);
                fin.position.set(sgn * (pW * 0.24), 0.064 * S, 0);
                fin.rotation.z = -sgn * 0.2;
                pPivot.add(fin);
                finGeo.dispose();
            }
        }
    }

    // ---- Sturdy Legs, Knee Cops, Greaves & Heavy Armored Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.074 * S,
            rJoint: 0.064 * S,
            rEnd: 0.056 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-28, 28], y: [-18, 18], z: [-18, 18] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower',
            yStartFrac: 0.08,
            yEndFrac: 0.62,
            clearance: 0.014 * S,
            flareTop: 0.01 * S,
            flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`greave_${side}`, greaveGeo, matSteel));
        greaveGeo.dispose();

        const kneeCopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.044 * S, 0.018 * S, 2, 2.3), 0.12);
        const kneeCop = makeMesh(`knee_cop_${side}`, kneeCopGeo, matBrass);
        kneeCop.position.set(0, 0.008 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeCop);
        kneeCopGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matDarkIron, hardware: matBrass },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    // ---- Standard Blind-Plug Sockets, Role Socket & Physics Collider ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.66), -(backSlice.rz + 0.046 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [hipSlice.rx + 0.048 * S, 0.02 * S, -0.02 * S], [0.22, 0, -0.15], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_dwarf_knight_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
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