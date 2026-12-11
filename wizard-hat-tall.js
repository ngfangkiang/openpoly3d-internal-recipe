// Asset: wizard_hat_tall | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tall sculpted vinyl-chibi wizard hat with S-curved brim, layered brass-buckled leather band, and 3-bone swaying tip.
// Rig: handheld_showcase | Pivot: attach-point (socket_head_top) | Hair Occlusion: none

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
        clearanceRadius: 0.44,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'arcane_focus'],
    sceneTags: ['hat', 'wizard', 'mage', 'wearable', 'fantasy', 'arcane'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'astral_indigo',
            options: ['astral_indigo', 'crimson_archmage', 'emerald_druid']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.16, step: 0.04 },
        crownHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        foldAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 0.8, step: 0.2 },
        hasArcaneBuckleAndCharms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Astral Indigo Hero',
            values: {
                colorway: 'astral_indigo',
                fitClearance: 1.0,
                crownHeightRatio: 1.0,
                foldAmount: 0.25,
                hasArcaneBuckleAndCharms: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Slouch',
            values: {
                colorway: 'emerald_druid',
                fitClearance: 0.96,
                crownHeightRatio: 0.8,
                foldAmount: 0.6,
                hasArcaneBuckleAndCharms: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Grand Archmage Spire',
            values: {
                colorway: 'crimson_archmage',
                fitClearance: 1.08,
                crownHeightRatio: 1.3,
                foldAmount: 0.2,
                hasArcaneBuckleAndCharms: true,
                nightMode: false,
                scale: 1.15
            }
        },
        night_or_state: {
            label: 'Starlight Ritual Night',
            values: {
                colorway: 'astral_indigo',
                fitClearance: 1.0,
                crownHeightRatio: 1.1,
                foldAmount: 0.4,
                hasArcaneBuckleAndCharms: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Upright Crimson Cone',
            values: {
                colorway: 'crimson_archmage',
                fitClearance: 1.04,
                crownHeightRatio: 1.2,
                foldAmount: 0.0,
                hasArcaneBuckleAndCharms: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['mage_robe_cape', 'arcane_grimoire_tome', 'crystal_wizard_staff', 'alchemist_satchel_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeOffsetGroup,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, makeBeveledExtrude,
        makeFeatherGeo, makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['astral_indigo', 'crimson_archmage', 'emerald_druid'], 'astral_indigo');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.16, 1.0);
    const crownHeightRatio = clamp(options.crownHeightRatio, 0.8, 1.3, 1.0);
    const foldAmount = clamp(options.foldAmount, 0.0, 0.8, 0.25);
    const hasArcaneBuckleAndCharms = options.hasArcaneBuckleAndCharms !== undefined
        ? Boolean(options.hasArcaneBuckleAndCharms)
        : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({
        colorway,
        fitClearance,
        crownHeightRatio,
        foldAmount,
        hasArcaneBuckleAndCharms,
        nightMode,
        scale: S
    });

    const PALETTES = {
        astral_indigo: {
            fabric: '#2E3B78',
            liner: '#1D2340',
            band: '#5A3A22',
            brass: '#D4A24C',
            quill: '#FFF6E5',
            core: '#00E5FF',
            patch: '#43539E'
        },
        crimson_archmage: {
            fabric: '#8C2736',
            liner: '#3B151D',
            band: '#472B1B',
            brass: '#DFAF52',
            quill: '#FFF2DC',
            core: '#FF9E2C',
            patch: '#B03A4B'
        },
        emerald_druid: {
            fabric: '#2B6947',
            liner: '#1A3828',
            band: '#634124',
            brass: '#C99B48',
            quill: '#F5EED8',
            core: '#FF3B6B',
            patch: '#3E855C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.astral_indigo;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id,
        name: meta.name,
        sceneTags: meta.sceneTags,
        hostRoleTrack: 'mage_chibi'
    });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const rInner = Math.max(0.196, clr.innerRx || 0.20, clr.innerRz || 0.20) * S;
    const L = strictLayout({
        S,
        rInner,
        rCrownBase: rInner + 0.018 * S,
        rBrimOuter: rInner * 2.12,
        brimThick: 0.024 * S,
        linerTopY: Math.max(0.135 * S, (clr.crownClearY || 0.13) * S),
        bandY0: 0.020 * S,
        bandH: 0.088 * S,
        lowerCrownH: 0.28 * S * crownHeightRatio,
        midSpireH: 0.30 * S * crownHeightRatio,
        tipLen: 0.26 * S * crownHeightRatio,
        rCrownMid: rInner * 0.68,
        rSpireTop: rInner * 0.34,
        bendX: -(0.045 + foldAmount * 0.11) * S,
        bendZ: -(0.035 + foldAmount * 0.095) * S
    });

    const matFabric = makeMat('mat_hat_fabric', 'primary_surface', {
        color: pal.fabric,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'cool'
    });
    const matPatch = makeMat('mat_hat_patch', 'secondary_trim', {
        color: pal.patch,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matLiner = makeMat('mat_hat_liner', 'secondary_trim', {
        color: pal.liner,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matBand = makeMat('mat_hat_band', 'cloth_accent', {
        color: pal.band,
        roughness: 0.70,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_hat_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matQuill = makeMat('mat_hat_quill', 'organic_skin', {
        color: pal.quill,
        roughness: 0.52,
        metalness: 0.02
    });
    const matCore = makeMat('mat_hat_gem', 'emissive_core', {
        color: pal.core,
        roughness: 0.10,
        metalness: 0.14,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.28,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const runeDecalMat = makeCanvasDecal('mat_hat_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E38';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.66;
            const py = cy + Math.sin(a) * r * 0.66;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.22,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.astral_indigo;
        if (matByName.mat_hat_fabric) matByName.mat_hat_fabric.color.set(p.fabric);
        if (matByName.mat_hat_patch) matByName.mat_hat_patch.color.set(p.patch);
        if (matByName.mat_hat_liner) matByName.mat_hat_liner.color.set(p.liner);
        if (matByName.mat_hat_band) matByName.mat_hat_band.color.set(p.band);
        if (matByName.mat_hat_brass) matByName.mat_hat_brass.color.set(p.brass);
        if (matByName.mat_hat_quill) matByName.mat_hat_quill.color.set(p.quill);
        if (matByName.mat_hat_gem) {
            matByName.mat_hat_gem.color.set(p.core);
            setDayEmissive(matByName.mat_hat_gem, p.core, 0.28);
            setNightEmissive(matByName.mat_hat_gem, p.core, 1.55);
        }
        if (matByName.mat_hat_rune_decal) {
            setDayEmissive(matByName.mat_hat_rune_decal, p.core, 0.18);
            setNightEmissive(matByName.mat_hat_rune_decal, p.core, 1.25);
        }
    });

    // 1. Wide S-Curved Double-Walled Brim (Watertight with Open Skull Cavity >= rInner)
    const brimProfile = [
        [L.rInner, 0.002 * S],
        [L.rCrownBase + 0.05 * S, -0.012 * S],
        [L.rBrimOuter * 0.78, -0.022 * S],
        [L.rBrimOuter * 0.96, -0.008 * S],
        [L.rBrimOuter, 0.008 * S],
        [L.rBrimOuter * 0.97, 0.022 * S],
        [L.rBrimOuter * 0.80, 0.004 * S],
        [L.rCrownBase + 0.04 * S, 0.016 * S],
        [L.rCrownBase, 0.030 * S],
        [L.rInner, 0.024 * S],
        [L.rInner, 0.002 * S]
    ];
    const brimMesh = markNamedPart(makeMesh('hat_brim_main', makeLatheProfile(brimProfile, 36, [1.0, 1.0, 1.04]), matFabric));
    animGroup.add(brimMesh);

    // Outer brass piping ring embedded cleanly along the brim lip
    const pipingPts = [];
    const pipingSegs = 32;
    for (let i = 0; i < pipingSegs; i++) {
        const a = (i / pipingSegs) * Math.PI * 2;
        const waveY = Math.sin(a * 2 + 0.4) * 0.004 * S;
        pipingPts.push([
            Math.cos(a) * (L.rBrimOuter - 0.004 * S),
            0.010 * S + waveY,
            Math.sin(a) * (L.rBrimOuter * 1.04 - 0.004 * S)
        ]);
    }
    const brimPiping = markNamedPart(makeMesh(
        'hat_brim_piping',
        makeTaperedTube(pipingPts, 0.011 * S, 36, 8, { closed: true }),
        matBrass
    ));
    animGroup.add(brimPiping);

    // 2. Recessed Dark Inner Sweatband & Vaulted Cavity Liner (Clears Host Skull)
    const linerProfile = [
        [L.rInner + 0.010 * S, 0.002 * S],
        [L.rInner + 0.010 * S, L.linerTopY * 0.65],
        [L.rInner * 0.65, L.linerTopY],
        [0, L.linerTopY + 0.012 * S],
        [0, L.linerTopY],
        [L.rInner * 0.60, L.linerTopY - 0.010 * S],
        [L.rInner, L.linerTopY * 0.60],
        [L.rInner, 0.002 * S],
        [L.rInner + 0.010 * S, 0.002 * S]
    ];
    const innerLiner = markNamedPart(makeMesh('hat_inner_liner', makeLatheProfile(linerProfile, 28), matLiner));
    animGroup.add(innerLiner);

    // 3. Lower Sculpted Crown (Hollow over Skull Cavity, Pinching above Hatband)
    const crownProfile = [
        [L.rCrownBase - 0.004 * S, 0.018 * S],
        [L.rCrownBase + 0.004 * S, 0.055 * S],
        [L.rCrownBase - 0.014 * S, 0.125 * S],
        [L.rCrownBase * 0.84, L.lowerCrownH * 0.68],
        [L.rCrownMid, L.lowerCrownH],
        [0, L.lowerCrownH + 0.012 * S],
        [0, L.linerTopY + 0.008 * S],
        [L.rInner + 0.008 * S, L.linerTopY * 0.68],
        [L.rInner + 0.008 * S, 0.018 * S],
        [L.rCrownBase - 0.004 * S, 0.018 * S]
    ];
    const crownLower = markNamedPart(makeMesh('hat_crown_lower', makeLatheProfile(crownProfile, 30), matFabric));
    animGroup.add(crownLower);

    // 4. Mid-Spire Crooked Wizard Cone (Tapered Tube with Fold-Driven Slouch)
    const spireBaseY = L.lowerCrownH - 0.032 * S;
    const spireTopPos = [
        L.bendX,
        spireBaseY + L.midSpireH * (1.0 - foldAmount * 0.14),
        L.bendZ
    ];
    const spirePts = [
        [0, spireBaseY, 0],
        [L.bendX * 0.25, spireBaseY + L.midSpireH * 0.36, L.bendZ * 0.22],
        [L.bendX * 0.68, spireBaseY + L.midSpireH * 0.72, L.bendZ * 0.64],
        spireTopPos
    ];
    const spireRadii = [
        L.rCrownMid * 1.04,
        L.rCrownMid * 0.80,
        L.rCrownMid * 0.56,
        L.rSpireTop
    ];
    const crownMidSpire = markNamedPart(makeMesh(
        'hat_crown_mid_spire',
        makeTaperedTube(spirePts, spireRadii, 16, 16, { capEnds: true }),
        matFabric
    ));
    animGroup.add(crownMidSpire);

    // Sculpted fabric pleat ring wrapping the crooked mid-crown bend
    const pleatCollar = makeMesh(
        'hat_spire_pleat_ring',
        makeLatheProfile([
            [L.rCrownMid * 0.88, -0.018 * S],
            [L.rCrownMid * 1.08, 0.0],
            [L.rCrownMid * 0.92, 0.022 * S],
            [L.rCrownMid * 0.80, 0.018 * S],
            [L.rCrownMid * 0.80, -0.018 * S],
            [L.rCrownMid * 0.88, -0.018 * S]
        ], 24),
        matFabric
    );
    pleatCollar.position.set(L.bendX * 0.22, spireBaseY + L.midSpireH * 0.28, L.bendZ * 0.20);
    pleatCollar.rotation.set(-0.14 - foldAmount * 0.16, 0, 0.16 + foldAmount * 0.18);
    animGroup.add(pleatCollar);

    // 5. 3-Bone Skinned Swaying Wizard Tip (crest_plume_pivot -> plume_1..3_bone)
    const crestPlumePivot = markNamedPart(makeBonePivot(
        'crest_plume_pivot',
        animGroup,
        [spireTopPos[0] * 0.94, spireTopPos[1] - 0.024 * S, spireTopPos[2] * 0.94],
        {
            role: 'hat_tip_sway',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-35, 45], z: [-35, 35] }
        }
    ));

    const tipDropY = L.tipLen * (0.72 - foldAmount * 0.82);
    const tipSweepX = L.bendX * (1.25 + foldAmount * 0.75) - 0.04 * S;
    const tipSweepZ = L.bendZ * (1.15 + foldAmount * 0.65) - 0.03 * S;
    const tipPts = [
        [0, 0, 0],
        [tipSweepX * 0.36, L.tipLen * (0.42 - foldAmount * 0.18), tipSweepZ * 0.34],
        [tipSweepX * 0.76, L.tipLen * (0.68 - foldAmount * 0.48), tipSweepZ * 0.74],
        [tipSweepX, tipDropY, tipSweepZ]
    ];
    const tipRadii = [
        L.rSpireTop * 1.02,
        L.rSpireTop * 0.68,
        L.rSpireTop * 0.38,
        0.012 * S
    ];
    const tipRig = makeSkinnedTube('hat_tip_skinned', tipPts, tipRadii, matFabric, {
        boneCount: 3,
        bonePrefix: 'plume',
        parent: crestPlumePivot,
        pinRoot: true,
        tubularSeg: 14,
        radialSeg: 12
    });
    markNamedPart(tipRig.mesh);

    // Brass finial cap & glowing arcane star bead mounted on tipBone
    const tipFinial = makeMesh(
        'hat_tip_finial',
        makeLatheProfile([
            [0, -0.014 * S],
            [0.018 * S, -0.008 * S],
            [0.022 * S, 0.006 * S],
            [0.012 * S, 0.020 * S],
            [0, 0.024 * S]
        ], 12),
        matBrass
    );
    tipFinial.position.set(tipRig.tipLocalPos[0], tipRig.tipLocalPos[1], tipRig.tipLocalPos[2]);
    tipRig.tipBone.add(tipFinial);

    const tipGem = makeMesh('hat_tip_star_gem', makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), matCore, false);
    tipGem.position.set(
        tipRig.tipLocalPos[0],
        tipRig.tipLocalPos[1] - 0.028 * S,
        tipRig.tipLocalPos[2]
    );
    tipRig.tipBone.add(tipGem);

    // 6. Layered Leather Hatband & Upper/Lower Brass Piping Trims (Stepped >= 0.008*S Proud)
    const rBandOut = L.rCrownBase + 0.014 * S;
    const bandProfile = [
        [L.rCrownBase - 0.002 * S, L.bandY0],
        [rBandOut, L.bandY0 + 0.004 * S],
        [rBandOut + 0.004 * S, L.bandY0 + L.bandH * 0.5],
        [rBandOut - 0.008 * S, L.bandY0 + L.bandH - 0.004 * S],
        [L.rCrownBase - 0.012 * S, L.bandY0 + L.bandH],
        [L.rCrownBase - 0.012 * S, L.bandY0],
        [L.rCrownBase - 0.002 * S, L.bandY0]
    ];
    const hatBand = markNamedPart(makeMesh('hat_leather_band', makeLatheProfile(bandProfile, 30), matBand));
    animGroup.add(hatBand);

    const bandTrimBot = makeMesh(
        'hat_band_trim_bot',
        makeLatheProfile([
            [rBandOut - 0.004 * S, L.bandY0 - 0.002 * S],
            [rBandOut + 0.008 * S, L.bandY0 + 0.006 * S],
            [rBandOut - 0.002 * S, L.bandY0 + 0.014 * S],
            [rBandOut - 0.004 * S, L.bandY0 - 0.002 * S]
        ], 30),
        matBrass
    );
    const bandTrimTop = makeMesh(
        'hat_band_trim_top',
        makeLatheProfile([
            [rBandOut - 0.012 * S, L.bandY0 + L.bandH - 0.012 * S],
            [rBandOut + 0.002 * S, L.bandY0 + L.bandH - 0.004 * S],
            [rBandOut - 0.010 * S, L.bandY0 + L.bandH + 0.005 * S],
            [rBandOut - 0.012 * S, L.bandY0 + L.bandH - 0.012 * S]
        ], 30),
        matBrass
    );
    animGroup.add(bandTrimBot, bandTrimTop);

    // 7. Front Arcane Buckle, Core Gem, Side Quill & Rear Crescent Charm (Structure Knob)
    const bandMidY = L.bandY0 + L.bandH * 0.50;
    if (hasArcaneBuckleAndCharms) {
        const buckleHost = makeOffsetGroup(animGroup, 'hat_buckle_offset', {
            rot: [-0.08, 0, 0],
            pos: [0, bandMidY, rBandOut + 0.008 * S]
        });

        const bucklePts = [
            [-0.064 * S, -0.052 * S],
            [0.064 * S, -0.052 * S],
            [0.072 * S, 0],
            [0.064 * S, 0.052 * S],
            [-0.064 * S, 0.052 * S],
            [-0.072 * S, 0]
        ];
        const buckleHole = [
            [-0.036 * S, -0.028 * S],
            [0.036 * S, -0.028 * S],
            [0.036 * S, 0.028 * S],
            [-0.036 * S, 0.028 * S]
        ];
        const buckleFrame = markNamedPart(makeMesh(
            'hat_front_buckle_frame',
            makeBeveledExtrude(bucklePts, 0.022 * S, 0.005 * S, {
                axis: 'z',
                cornerRadius: 0.010 * S,
                bevelSegments: 2,
                holes: [buckleHole]
            }),
            matBrass
        ));
        buckleHost.add(buckleFrame);

        const buckleBack = makeMesh(
            'hat_front_buckle_backing',
            makeRoundedBox(0.088 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.4),
            matLiner
        );
        buckleBack.position.set(0, 0, -0.006 * S);
        buckleHost.add(buckleBack);

        // 4 chunky corner rivets on the buckle frame
        const rivetOffsets = [
            [-0.050 * S, 0.038 * S],
            [0.050 * S, 0.038 * S],
            [-0.050 * S, -0.038 * S],
            [0.050 * S, -0.038 * S]
        ];
        rivetOffsets.forEach(([rx, ry], idx) => {
            const rv = makeMesh(`hat_buckle_rivet_${idx + 1}`, new THREE.SphereGeometry(0.0075 * S, 8, 6), matBrass);
            rv.position.set(rx, ry, 0.014 * S);
            buckleHost.add(rv);
        });

        // Standard Energy Core Node (core_pivot) inside front buckle
        const corePivot = markNamedPart(makeBonePivot(
            'core_pivot',
            buckleHost,
            [0, 0, 0.014 * S],
            {
                role: 'energy_core',
                kind: 'rigid_pivot',
                axes: ['z'],
                limitsDeg: { z: [-360, 360] },
                idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
            }
        ));
        const frontGem = makeMesh(
            'hat_buckle_core_gem',
            makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)),
            matCore,
            false
        );
        frontGem.scale.set(0.95, 1.18, 0.65);
        corePivot.add(frontGem);

        // Asymmetric Left-Side (+X) Sculpted Quill Feather & Brass Clasp Loop
        const quillClasp = makeMesh(
            'hat_quill_clasp',
            makeRoundedBox(0.026 * S, 0.036 * S, 0.030 * S, 0.007 * S, 2, 2.4),
            matBrass
        );
        quillClasp.position.set(rBandOut * 0.96, bandMidY + 0.010 * S, 0.055 * S);
        quillClasp.rotation.set(0, 0.25, -0.10);
        animGroup.add(quillClasp);

        const quillFeather = markNamedPart(makeMesh(
            'hat_side_quill_feather',
            makeFeatherGeo(0.24 * S, 0.068 * S, 0.012 * S, {
                side: 'l',
                droop: 0.024 * S,
                curveX: 0.022 * S,
                style: 'plume_phoenix'
            }),
            matQuill
        ));
        quillFeather.position.set(rBandOut * 0.96, bandMidY + 0.006 * S, 0.048 * S);
        quillFeather.rotation.set(-1.18, 0.42, -0.28);
        animGroup.add(quillFeather);

        // Asymmetric Right-Rear (-X, -Z) Brass Crescent Moon Charm for back_34 Polish
        const crescentPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = -Math.PI * 0.68 + (i / 10) * Math.PI * 1.36;
            crescentPts.push([Math.cos(a) * 0.038 * S, Math.sin(a) * 0.038 * S]);
        }
        for (let i = 10; i >= 0; i--) {
            const a = -Math.PI * 0.68 + (i / 10) * Math.PI * 1.36;
            crescentPts.push([Math.cos(a) * 0.024 * S + 0.011 * S, Math.sin(a) * 0.024 * S]);
        }
        const crescentCharm = markNamedPart(makeMesh(
            'hat_rear_crescent_charm',
            makeBeveledExtrude(crescentPts, 0.010 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }),
            matBrass
        ));
        crescentCharm.position.set(-rBandOut * 0.78, bandMidY + 0.018 * S, -rBandOut * 0.66);
        crescentCharm.rotation.set(0.12, -2.35, 0.24);
        animGroup.add(crescentCharm);
    }

    // 8. Sculpted Back-Brim Stitched Patch & Celestial Medallion Disc + Rune Decal (All-Around 4-View Polish)
    const backPatch = makeMesh(
        'hat_back_brim_patch',
        makeRoundedBox(0.095 * S, 0.012 * S, 0.072 * S, 0.005 * S, 2, 2.3),
        matPatch
    );
    backPatch.position.set(0.055 * S, 0.011 * S, -(L.rCrownBase + 0.115 * S));
    backPatch.rotation.set(0.08, -0.32 + (rand() - 0.5) * 0.06, -0.04);
    animGroup.add(backPatch);

    // Sculpted brass medallion disc on right-front crown hosting the circular arcane rune decal
    const medallionDisc = markNamedPart(makeMesh(
        'hat_rune_medallion_disc',
        makeLatheProfile([
            [0, -0.008 * S],
            [0.046 * S, -0.008 * S],
            [0.048 * S, 0.006 * S],
            [0.042 * S, 0.011 * S],
            [0, 0.011 * S]
        ], 20),
        matBrass
    ));
    medallionDisc.position.set(-L.rCrownBase * 0.66, L.bandY0 + L.bandH + 0.072 * S, L.rCrownBase * 0.62);
    medallionDisc.rotation.set(1.36, 0.0, 0.76);
    animGroup.add(medallionDisc);

    mountSurfaceDecal('hat_rune_medallion_decal', medallionDisc, runeDecalMat, [0.074 * S, 0.074 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: medallionDisc
    });

    // 5 Celestial Brass Star Studs Distributed Around Crown & Rear Brim
    const studCoords = [
        [L.rCrownBase * 0.56, L.bandY0 + L.bandH + 0.065 * S, L.rCrownBase * 0.68],
        [-L.rCrownBase * 0.80, L.bandY0 + L.bandH + 0.048 * S, -L.rCrownBase * 0.34],
        [L.rCrownBase * 0.28, L.bandY0 + L.bandH + 0.095 * S, -L.rCrownBase * 0.78],
        [L.rBrimOuter * 0.72, 0.014 * S, L.rBrimOuter * 0.44],
        [-L.rBrimOuter * 0.66, 0.014 * S, L.rBrimOuter * 0.48]
    ];
    studCoords.forEach(([sx, sy, sz], idx) => {
        const stud = makeMesh(
            `hat_celestial_stud_${idx + 1}`,
            makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)),
            matBrass
        );
        stud.position.set(sx, sy, sz);
        stud.scale.set(1.0, 0.55, 1.0);
        stud.rotation.set((rand() - 0.5) * 0.25, idx * 0.7, (rand() - 0.5) * 0.25);
        animGroup.add(stud);
    });

    // 9. Strongly-Bound Sockets & Analytical Physics Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('arcane_orb_slot', tipRig.tipBone, tipRig.tipLocalPos, [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addCollider({
        name: 'col_hat_brim',
        type: 'box',
        parentNode: animGroup,
        center: [0, 0.055 * S, 0],
        halfExtents: [L.rBrimOuter, 0.085 * S, L.rBrimOuter * 1.04],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_spire',
        type: 'capsule',
        parentNode: animGroup,
        center: [L.bendX * 0.5, L.lowerCrownH + L.midSpireH * 0.45, L.bendZ * 0.5],
        radius: L.rCrownMid * 0.85,
        height: (L.lowerCrownH + L.midSpireH + L.tipLen * 0.5),
        axis: 'y',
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