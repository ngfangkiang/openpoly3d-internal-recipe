// Asset: pearl_necklace_strand | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Graduated cultured pearl collar necklace with articulated rear filigree box-clasp & teardrop pendant.
// Host-envelope cleared via evalWearableClearance('cape_gear'), Zeroed Rest Pose, 4-view polished.

export const meta = {
    id: 'pearl_necklace_strand',
    name: 'Pearl Necklace Strand',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_neck', 'openable_clasp', 'swaying_pendant'],
    sceneTags: ['jewelry', 'necklace', 'pearl', 'wearable', 'luxury', 'heirloom'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_akoya', options: ['ivory_akoya', 'tahitian_obsidian', 'rose_champagne'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        hasSecondStrand: { type: 'boolean', group: 'structure', default: true },
        hasPendant: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Akoya Heirloom',
            values: { colorway: 'ivory_akoya', fitClearance: 1.0, hasSecondStrand: true, hasPendant: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Choker Strand',
            values: { colorway: 'ivory_akoya', fitClearance: 0.9, hasSecondStrand: false, hasPendant: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Opera Double',
            values: { colorway: 'rose_champagne', fitClearance: 1.15, hasSecondStrand: true, hasPendant: true, openAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Moonlit Tahitian Open',
            values: { colorway: 'tahitian_obsidian', fitClearance: 1.05, hasSecondStrand: true, hasPendant: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist Pendant',
            values: { colorway: 'rose_champagne', fitClearance: 1.0, hasSecondStrand: false, hasPendant: true, openAmount: 0.25, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['royal_tiara_circlet', 'velvet_jewelry_bust', 'filigree_earring_pair', 'gilded_brooch_clasp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeRecessedPanel, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_akoya', 'tahitian_obsidian', 'rose_champagne'], 'ivory_akoya');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const hasSecondStrand = options.hasSecondStrand !== undefined ? Boolean(options.hasSecondStrand) : true;
    const hasPendant = options.hasPendant !== undefined ? Boolean(options.hasPendant) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, hasSecondStrand, hasPendant, openAmount, nightMode, scale: S });

    const PALETTES = {
        ivory_akoya: { pearl: '#FFF7EB', metal: '#D4A24C', silk: '#C9B59C', trim: '#5A3A22', gem: '#00E5FF' },
        tahitian_obsidian: { pearl: '#3A4552', metal: '#C4CFD9', silk: '#2B3038', trim: '#232A34', gem: '#FF3B6B' },
        rose_champagne: { pearl: '#F6D6CE', metal: '#D8967E', silk: '#B88B80', trim: '#6B3B45', gem: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_akoya;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });

    const baseCollarRx = Math.max(0.118, (clr.collarHalfW || 0.135) * 0.88) * fitClearance * S;
    const L = strictLayout({
        S,
        rx: baseCollarRx,
        rzFront: baseCollarRx * 1.14,
        rzBack: baseCollarRx * 0.90,
        yBack: 0.044 * S,
        yFront: -0.054 * S,
        rx2: baseCollarRx * 1.08,
        rzFront2: baseCollarRx * 1.26,
        yFront2: -0.106 * S,
        rCord: 0.0042 * S,
        rPearlMax: 0.0195 * S,
        rPearlMin: 0.0125 * S,
        rSecondMax: 0.0155 * S,
        rSecondMin: 0.0105 * S,
        rSpacer: 0.0102 * S,
        claspW: 0.046 * S,
        claspH: 0.024 * S,
        claspD: 0.022 * S,
        rDrop: 0.0185 * S,
        dropH: 0.052 * S,
        pearlCount: 19,
        secondCount: 15
    });

    const matPearl = makeMat('mat_pearl_nacre', 'primary_surface', {
        color: pal.pearl, roughness: 0.22, metalness: 0.18, hdrMetalness: 0.24,
        clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.95, hdrClearcoatRoughness: 0.08,
        surfaceFinish: 'glossy', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_gold_filigree', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSilk = makeMat('mat_silk_cord', 'cloth_accent', {
        color: pal.silk, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_enamel_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.06
    });
    const matGem = makeMat('mat_core_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.10, metalness: 0.15,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matHallmark = makeCanvasDecal('mat_hallmark_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.24)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('18K', cx, cy - h * 0.10, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('AKOYA', cx, cy + h * 0.16, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_akoya;
        if (matByName.mat_pearl_nacre) matByName.mat_pearl_nacre.color.set(p.pearl);
        if (matByName.mat_gold_filigree) matByName.mat_gold_filigree.color.set(p.metal);
        if (matByName.mat_silk_cord) matByName.mat_silk_cord.color.set(p.silk);
        if (matByName.mat_enamel_trim) matByName.mat_enamel_trim.color.set(p.trim);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_core_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_core_gem, p.gem, 1.35);
        }
    });

    const evalPrimaryPoint = (theta) => {
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        const uFront = 0.5 * (1 + c);
        const x = s * L.rx;
        const z = c >= 0 ? c * L.rzFront : c * L.rzBack;
        const y = L.yBack + (L.yFront - L.yBack) * Math.pow(uFront, 1.35);
        return [x, y, z];
    };

    const evalSecondPoint = (theta) => {
        const c = Math.cos(theta);
        const s = Math.sin(theta);
        const uFront = 0.5 * (1 + c);
        const x = s * (L.rx + (L.rx2 - L.rx) * Math.pow(uFront, 0.85));
        const z = c >= 0 ? c * L.rzFront2 : c * L.rzBack;
        const y = L.yBack - 0.004 * S + (L.yFront2 - (L.yBack - 0.004 * S)) * Math.pow(uFront, 1.25);
        return [x, y, z];
    };

    const evalTangent = (fn, theta) => {
        const eps = 0.015;
        const pA = fn(theta - eps);
        const pB = fn(theta + eps);
        return new THREE.Vector3(pB[0] - pA[0], pB[1] - pA[1], pB[2] - pA[2]).normalize();
    };

    const makeRondelleGeo = (rOut, thick) => makeLatheProfile([
        [0, -thick * 0.5],
        [rOut * 0.72, -thick * 0.5],
        [rOut, -thick * 0.22],
        [rOut * 1.08, 0],
        [rOut, thick * 0.22],
        [rOut * 0.72, thick * 0.5],
        [0, thick * 0.5]
    ], lodSeg(10, 6));

    const orientToTangent = (obj, tanVec) => {
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tanVec);
        obj.quaternion.copy(q);
    };

    const strandGroup = markNamedPart(makeGroup('necklace_strand_group'));
    animGroup.add(strandGroup);

    const cordPts1 = [];
    const cordSteps = 36;
    const maxSpanRad = Math.PI * 0.945;
    for (let i = 0; i <= cordSteps; i++) {
        const t = i / cordSteps;
        const theta = -maxSpanRad + t * (maxSpanRad * 2);
        cordPts1.push(evalPrimaryPoint(theta));
    }
    strandGroup.add(markNamedPart(makeMesh('primary_silk_cord', makeTaperedTube(cordPts1, L.rCord, lodSeg(34, 18), lodSeg(8, 6)), matSilk)));

    const spacerGeo1 = makeRondelleGeo(L.rSpacer, 0.0072 * S);
    const pearlSpanRad = Math.PI * 0.855;
    const halfCount1 = Math.floor(L.pearlCount / 2);
    for (let idx = -halfCount1; idx <= halfCount1; idx++) {
        const frac = idx / halfCount1;
        const theta = frac * pearlSpanRad;
        const absF = Math.abs(frac);
        const rP = L.rPearlMax - (L.rPearlMax - L.rPearlMin) * Math.pow(absF, 1.15);
        const pos = evalPrimaryPoint(theta);
        const pearlGeo = makeSmoothBlob(rP, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6),
            amp: 0.016, freq: 2.3, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 120 + idx
        });
        const pearlMesh = makeMesh(`pearl_primary_${idx + halfCount1 + 1}`, pearlGeo, matPearl);
        pearlMesh.position.set(pos[0], pos[1], pos[2]);
        strandGroup.add(pearlMesh);

        if (idx === -halfCount1 || idx === halfCount1 || idx === -1 || idx === 0 || idx === -4 || idx === 3 || idx === -7 || idx === 6) {
            const spTheta = theta + (pearlSpanRad / halfCount1) * 0.5;
            if (Math.abs(spTheta) < pearlSpanRad + 0.06) {
                const spPos = evalPrimaryPoint(spTheta);
                const spMesh = makeMesh(`gold_rondelle_p_${idx + halfCount1 + 1}`, spacerGeo1, matMetal);
                spMesh.position.set(spPos[0], spPos[1], spPos[2]);
                orientToTangent(spMesh, evalTangent(evalPrimaryPoint, spTheta));
                strandGroup.add(spMesh);
            }
        }
    }

    if (hasSecondStrand) {
        const secondGroup = markNamedPart(makeGroup('second_strand_group'));
        strandGroup.add(secondGroup);

        const cordPts2 = [];
        for (let i = 0; i <= cordSteps; i++) {
            const t = i / cordSteps;
            const theta = -maxSpanRad + t * (maxSpanRad * 2);
            cordPts2.push(evalSecondPoint(theta));
        }
        secondGroup.add(markNamedPart(makeMesh('second_silk_cord', makeTaperedTube(cordPts2, L.rCord * 0.92, lodSeg(32, 16), lodSeg(8, 6)), matSilk)));

        const spacerGeo2 = makeRondelleGeo(L.rSpacer * 0.84, 0.0062 * S);
        const spanRad2 = Math.PI * 0.80;
        const halfCount2 = Math.floor(L.secondCount / 2);
        for (let idx = -halfCount2; idx <= halfCount2; idx++) {
            const frac = idx / halfCount2;
            const theta = frac * spanRad2;
            const absF = Math.abs(frac);
            const rP2 = L.rSecondMax - (L.rSecondMax - L.rSecondMin) * Math.pow(absF, 1.15);
            const pos2 = evalSecondPoint(theta);
            const pGeo2 = makeSmoothBlob(rP2, {
                wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6),
                amp: 0.015, freq: 2.5, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.0, seed: 310 + idx
            });
            const pMesh2 = makeMesh(`pearl_second_${idx + halfCount2 + 1}`, pGeo2, matPearl);
            pMesh2.position.set(pos2[0], pos2[1], pos2[2]);
            secondGroup.add(pMesh2);

            if (idx === -1 || idx === 0 || idx === -4 || idx === 3) {
                const spTheta2 = theta + (spanRad2 / halfCount2) * 0.5;
                const spPos2 = evalSecondPoint(spTheta2);
                const spMesh2 = makeMesh(`gold_rondelle_s_${idx + halfCount2 + 1}`, spacerGeo2, matMetal);
                spMesh2.position.set(spPos2[0], spPos2[1], spPos2[2]);
                orientToTangent(spMesh2, evalTangent(evalSecondPoint, spTheta2));
                secondGroup.add(spMesh2);
            }
        }
    }

    const claspPos = [0, L.yBack, -L.rzBack];
    const claspGroup = markNamedPart(makeGroup('rear_clasp_assembly'));
    claspGroup.position.set(claspPos[0], claspPos[1], claspPos[2]);
    animGroup.add(claspGroup);

    const claspHousing = markNamedPart(makeMesh(
        'clasp_filigree_housing',
        makeRoundedBox(L.claspW, L.claspH, L.claspD, 0.007 * S, 2, 2.5),
        matMetal
    ));
    claspGroup.add(claspHousing);

    const claspBackBay = makeMesh(
        'clasp_enamel_inlay',
        makeRecessedPanel(L.claspW * 0.78, L.claspH * 0.72, 0.008 * S, 0.004 * S, 0.004 * S, 0.0018 * S, { upAxis: '-z' }),
        matTrim
    );
    claspBackBay.position.set(0, 0, -L.claspD * 0.5 - 0.002 * S);
    claspGroup.add(claspBackBay);

    const claspGem = makeMesh('clasp_cabochon_gem', makeSmoothBlob(0.0068 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.25, scaleY: 0.9, scaleZ: 0.65 }), matGem);
    claspGem.position.set(0, 0, -L.claspD * 0.5 - 0.0045 * S);
    claspGroup.add(claspGem);

    const cupGeo = makeLatheProfile([
        [0, 0],
        [0.0095 * S, 0],
        [0.0085 * S, 0.006 * S],
        [0.0062 * S, 0.016 * S],
        [0, 0.016 * S]
    ], lodSeg(10, 6));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cup = makeMesh(`clasp_terminal_cup_${side}`, cupGeo, matMetal);
        cup.position.set(sgn * (L.claspW * 0.44), 0, 0.001 * S);
        cup.rotation.z = sgn * -Math.PI * 0.5;
        claspGroup.add(cup);
    }

    const hallmarkTag = makeMesh('clasp_hallmark_tag', makeLatheProfile([
        [0, -0.0018 * S],
        [0.0095 * S, -0.0018 * S],
        [0.0102 * S, 0],
        [0.0095 * S, 0.0018 * S],
        [0, 0.0018 * S]
    ], lodSeg(14, 8)), matMetal);
    hallmarkTag.position.set(L.claspW * 0.36, -L.claspH * 0.72, -0.002 * S);
    hallmarkTag.rotation.x = Math.PI * 0.5;
    claspGroup.add(hallmarkTag);

    const tagLink = makeMesh('clasp_tag_jump_ring', makeTaperedTube([
        [L.claspW * 0.36, -L.claspH * 0.36, -0.002 * S],
        [L.claspW * 0.36, -L.claspH * 0.56, -0.002 * S]
    ], 0.0024 * S, 6, 6), matMetal);
    claspGroup.add(tagLink);

    mountSurfaceDecal('hallmark_decal_back', hallmarkTag, matHallmark, [0.016 * S, 0.016 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0025 * S, conformToSurface: 'auto', parent: claspGroup
    });

    const claspPivot = markNamedPart(mountPivotAtLocal('clasp_pivot', claspGroup, [0, L.claspH * 0.44, -L.claspD * 0.16], {
        role: 'clasp_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
    }));
    const claspOffset = makeOffsetGroup(claspPivot, 'clasp_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const latchTongue = makeMesh('clasp_safety_latch', makeRoundedBox(L.claspW * 0.62, 0.0075 * S, L.claspD * 0.78, 0.0025 * S, 2, 2.4), matMetal);
    latchTongue.position.set(0, 0.003 * S, 0.004 * S);
    const latchThumbTab = makeMesh('clasp_thumb_tab', makeRoundedBox(0.014 * S, 0.010 * S, 0.008 * S, 0.0028 * S, 2, 2.5), matMetal);
    latchThumbTab.position.set(0, 0.005 * S, L.claspD * 0.42);
    claspOffset.add(latchTongue, latchThumbTab);

    if (hasPendant) {
        const anchorY = hasSecondStrand ? L.yFront2 : L.yFront;
        const anchorZ = hasSecondStrand ? L.rzFront2 : L.rzFront;

        const bailRing = markNamedPart(makeMesh('pendant_bail_crown', makeRoundedBox(0.022 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.5), matMetal));
        bailRing.position.set(0, anchorY - 0.015 * S, anchorZ + 0.002 * S);
        animGroup.add(bailRing);

        const pendantPivot = markNamedPart(mountPivotAtLocal('pendant_pivot', animGroup, [0, anchorY - 0.024 * S, anchorZ + 0.004 * S], {
            role: 'pendant_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-18, 35], z: [-22, 22] }
        }));
        const pendantOffset = makeOffsetGroup(pendantPivot, 'pendant_swing_offset', {
            rot: [openAmount * 0.22, 0, openAmount * 0.14]
        });

        const bezelPlate = makeMesh('pendant_filigree_bezel', makeRoundedBox(0.024 * S, 0.024 * S, 0.011 * S, 0.0055 * S, 2, 2.5), matMetal);
        bezelPlate.position.set(0, -0.012 * S, 0);
        pendantOffset.add(bezelPlate);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pendantOffset, [0, -0.012 * S, 0.0065 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const coreGem = makeMesh('pendant_halo_gem', makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)), matGem, false);
        coreGem.scale.set(1.0, 1.15, 0.65);
        corePivot.add(coreGem);

        const dropCap = makeMesh('pendant_drop_cap', makeLatheProfile([
            [0, 0],
            [0.0125 * S, 0],
            [0.0145 * S, -0.007 * S],
            [0.0095 * S, -0.012 * S],
            [0, -0.012 * S]
        ], lodSeg(12, 8)), matMetal);
        dropCap.position.set(0, -0.023 * S, 0);
        pendantOffset.add(dropCap);

        const dropPearlGeo = makeLatheProfile([
            [0, 0],
            [L.rDrop * 0.34, -L.dropH * 0.08],
            [L.rDrop * 0.68, -L.dropH * 0.28],
            [L.rDrop * 0.96, -L.dropH * 0.56],
            [L.rDrop * 1.0, -L.dropH * 0.74],
            [L.rDrop * 0.72, -L.dropH * 0.92],
            [0, -L.dropH]
        ], lodSeg(16, 10));
        const dropPearl = markNamedPart(makeMesh('pendant_teardrop_pearl', dropPearlGeo, matPearl));
        dropPearl.position.set(0, -0.024 * S, 0);
        pendantOffset.add(dropPearl);

        for (let pIdx = 0; pIdx < 4; pIdx++) {
            const ang = (pIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);
            const prongPts = [
                [ca * 0.007 * S, -0.024 * S, sa * 0.007 * S],
                [ca * L.rDrop * 0.76, -0.024 * S - L.dropH * 0.28, sa * L.rDrop * 0.76],
                [ca * L.rDrop * 0.94, -0.024 * S - L.dropH * 0.44, sa * L.rDrop * 0.94]
            ];
            pendantOffset.add(makeMesh(`pendant_prong_${pIdx + 1}`, makeTaperedTube(prongPts, [0.0028 * S, 0.0022 * S, 0.0014 * S], 8, 6), matMetal));
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addAutoCollider([animGroup], { name: 'col_pearl_necklace', type: 'box', layer: 'equipment', pad: 0.008 * S });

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